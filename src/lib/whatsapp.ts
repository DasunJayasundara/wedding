import { Guest } from '@/types'
import { getInviteUrl } from './invite-url'

export function generateWhatsAppMessage(guest: Guest): string {
  const inviteUrl = getInviteUrl(guest.token)
  return `💍 *Wedding Invitation*

Dear ${guest.name},

With love and blessings from our families, we warmly invite you to celebrate the wedding of *Nethmi & Dasun*.

📅 *15 January 2027*
🕘 *Poruwa Ceremony: 9:45 AM*
📍 *The Grand Walawwa, Sapphire Hall*
   Kegalle, Sri Lanka

We would be truly delighted to have you join us on this special day.

Please view your personalized invitation and confirm your attendance:
${inviteUrl}

With warmest regards,
Nethmi & Dasun 💕`
}

export function getWhatsAppShareUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, '')
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`
}

export function getWhatsAppShareUrlNoPhone(message: string): string {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/?text=${encodedMessage}`
}

export async function sendWhatsAppBusinessMessage(
  phone: string,
  guest: Guest
): Promise<{ success: boolean; error?: string }> {
  const apiToken = process.env.WHATSAPP_API_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID

  if (!apiToken || !phoneNumberId) {
    return { success: false, error: 'WhatsApp Business API not configured' }
  }

  const inviteUrl = getInviteUrl(guest.token)
  const cleanPhone = phone.replace(/\D/g, '')

  try {
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: cleanPhone,
          type: 'template',
          template: {
            name: 'wedding_invitation',
            language: { code: 'en' },
            components: [
              {
                type: 'body',
                parameters: [
                  { type: 'text', text: guest.name },
                  { type: 'text', text: inviteUrl },
                ],
              },
            ],
          },
        }),
      }
    )

    if (!response.ok) {
      const error = await response.json()
      return { success: false, error: JSON.stringify(error) }
    }

    return { success: true }
  } catch (error) {
    return { success: false, error: String(error) }
  }
}
