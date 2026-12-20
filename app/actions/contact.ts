'use server'

import { z } from 'zod'
import { Resend } from 'resend'
import { headers } from 'next/headers'

// Mock Resend and Telegram instances for demonstration if keys are missing
// In a real production environment, you should enforce these keys to exist
const RESEND_API_KEY = process.env.RESEND_API_KEY || 're_mock_key'
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'mock_bot_token'
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || 'mock_chat_id'
const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY || '1x0000000000000000000000000000000AA' // Cloudflare "Always Passes" test key

const resend = new Resend(RESEND_API_KEY)

const formSchema = z.object({
  name: z.string().min(2),
  contactMethod: z.string().min(1),
  contactValue: z.string().min(3),
  format: z.string().min(1),
  time: z.string().min(1),
  comment: z.string().optional(),
  consent: z.literal('true'),
  botField: z.string().optional(),
  cfTurnstileResponse: z.string().min(1, 'Пройдите проверку безопасности'),
})

// Simple in-memory rate limiting (Note: Use Redis/Vercel KV for multi-instance production)
const rateLimitMap = new Map<string, { count: number; timestamp: number }>()
const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minute
const MAX_REQUESTS = 3 // max 3 requests per minute per IP

async function verifyTurnstileToken(token: string, ip: string) {
  try {
    const formData = new URLSearchParams()
    formData.append('secret', TURNSTILE_SECRET_KEY)
    formData.append('response', token)
    formData.append('remoteip', ip)

    const url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
    const result = await fetch(url, {
      body: formData,
      method: 'POST',
    })

    const outcome = await result.json()
    return outcome.success
  } catch (err) {
    console.error('Turnstile verification failed:', err)
    return false
  }
}

export async function submitContactForm(formData: FormData) {
  try {
    const headersList = await headers()
    const ip = headersList.get('x-forwarded-for') || '127.0.0.1'

    // 1. Rate Limiting
    const now = Date.now()
    const rateData = rateLimitMap.get(ip)
    
    if (rateData) {
      if (now - rateData.timestamp < RATE_LIMIT_WINDOW) {
        if (rateData.count >= MAX_REQUESTS) {
          return { error: 'Слишком много попыток. Пожалуйста, подождите минуту.' }
        }
        rateData.count += 1
      } else {
        rateLimitMap.set(ip, { count: 1, timestamp: now })
      }
    } else {
      rateLimitMap.set(ip, { count: 1, timestamp: now })
    }

    // 2. Data Validation
    const data = Object.fromEntries(formData.entries())
    
    // Honeypot check
    if (data.botField) {
      console.warn(`Honeypot triggered from IP: ${ip}`)
      return { success: true } // Silently succeed for bots
    }

    const validatedFields = formSchema.safeParse(data)
    
    if (!validatedFields.success) {
      return { error: 'Некорректные данные формы. Проверьте правильность заполнения.' }
    }

    const { name, contactMethod, contactValue, format, time, comment, cfTurnstileResponse } = validatedFields.data

    // 3. Turnstile Verification
    const isHuman = await verifyTurnstileToken(cfTurnstileResponse, ip)
    if (!isHuman) {
      return { error: 'Проверка безопасности не пройдена. Попробуйте еще раз.' }
    }

    // 4. Send Notifications (Telegram & Email)
    const message = `
Новая заявка с сайта!
Имя: ${name}
Связь: ${contactMethod} - ${contactValue}
Формат: ${format}
Время: ${time}
Комментарий: ${comment || 'Нет комментариев'}
    `

    // In a real app, you would await these. Since we are using mock keys by default, we'll try/catch them
    // to prevent the app from crashing if the user hasn't set up the keys yet.
    
    // Send to Telegram
    if (TELEGRAM_BOT_TOKEN !== 'mock_bot_token') {
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message }),
      }).catch(console.error)
    } else {
      console.log('Mock Telegram Send:', message)
    }

    // Send Email via Resend
    if (RESEND_API_KEY !== 're_mock_key') {
      await resend.emails.send({
        from: 'Website Contact Form <onboarding@resend.dev>',
        to: ['your-email@example.com'], // Replace with actual email
        subject: `Новая заявка: ${name}`,
        text: message,
      }).catch(console.error)
    } else {
      console.log('Mock Resend Email:', message)
    }

    return { success: true }

  } catch (error) {
    console.error('Server Action Error:', error)
    return { error: 'Произошла ошибка при отправке. Пожалуйста, попробуйте позже.' }
  }
}
