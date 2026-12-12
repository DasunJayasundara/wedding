import { Resend } from 'resend'
import { Guest, RSVPResponse } from '@/types'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendRSVPNotification(guest: Guest, rsvp: RSVPResponse) {
  const notificationEmail = process.env.NOTIFICATION_EMAIL
  if (!notificationEmail) return

  const statusText = rsvp.status === 'accepted' ? '✅ Joyfully Accepted' : '❌ Regretfully Declined'
  const attendeeList = rsvp.attendee_names?.length
    ? rsvp.attendee_names.join(', ')
    : 'Not specified'

  const html = `
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #fdf8f0; border: 1px solid #c9a84c;">
      <div style="text-align: center; padding: 20px 0; border-bottom: 2px solid #c9a84c;">
        <h1 style="color: #8b1a1a; font-size: 24px; margin: 0;">💍 New RSVP Response</h1>
        <p style="color: #6b5a3e; margin: 5px 0;">Nethmi &amp; Dasun's Wedding</p>
      </div>
      <div style="padding: 20px 0;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #6b5a3e; font-weight: bold; width: 40%;">Guest Name:</td><td style="padding: 8px 0; color: #2c1810;">${guest.name}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b5a3e; font-weight: bold;">Status:</td><td style="padding: 8px 0; color: #2c1810;">${statusText}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b5a3e; font-weight: bold;">Confirmed Guests:</td><td style="padding: 8px 0; color: #2c1810;">${rsvp.confirmed_count} of ${guest.max_guests} allocated</td></tr>
          <tr><td style="padding: 8px 0; color: #6b5a3e; font-weight: bold;">Attendee Names:</td><td style="padding: 8px 0; color: #2c1810;">${attendeeList}</td></tr>
          ${rsvp.contact_number ? `<tr><td style="padding: 8px 0; color: #6b5a3e; font-weight: bold;">Contact:</td><td style="padding: 8px 0; color: #2c1810;">${rsvp.contact_number}</td></tr>` : ''}
          ${rsvp.dietary_requirements ? `<tr><td style="padding: 8px 0; color: #6b5a3e; font-weight: bold;">Dietary:</td><td style="padding: 8px 0; color: #2c1810;">${rsvp.dietary_requirements}</td></tr>` : ''}
          ${rsvp.message_to_couple ? `<tr><td style="padding: 8px 0; color: #6b5a3e; font-weight: bold;">Message:</td><td style="padding: 8px 0; color: #2c1810; font-style: italic;">"${rsvp.message_to_couple}"</td></tr>` : ''}
          <tr><td style="padding: 8px 0; color: #6b5a3e; font-weight: bold;">Submitted:</td><td style="padding: 8px 0; color: #2c1810;">${new Date(rsvp.submitted_at).toLocaleString('en-LK', { timeZone: 'Asia/Colombo' })}</td></tr>
        </table>
      </div>
      <div style="text-align: center; padding: 15px 0; border-top: 2px solid #c9a84c; color: #6b5a3e; font-size: 12px;">
        View all responses in your <a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/dashboard" style="color: #8b1a1a;">Admin Dashboard</a>
      </div>
    </div>
  `

  try {
    await resend.emails.send({
      from: 'Wedding Invitation <onboarding@resend.dev>',
      to: notificationEmail,
      subject: `RSVP ${rsvp.status === 'accepted' ? 'Accepted' : 'Declined'} — ${guest.name}`,
      html,
    })
  } catch (error) {
    console.error('Failed to send email notification:', error)
  }
}

export async function sendGuestConfirmationEmail(guest: Guest, rsvp: RSVPResponse) {
  if (!guest.phone) return // Only send if email available — phone used for WhatsApp

  const isAccepted = rsvp.status === 'accepted'
  const html = `
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #fdf8f0; border: 1px solid #c9a84c;">
      <div style="text-align: center; padding: 20px 0;">
        <h1 style="color: #8b1a1a; font-size: 28px;">💍 Nethmi &amp; Dasun</h1>
        <p style="color: #c9a84c; font-size: 16px;">15 January 2027</p>
      </div>
      <div style="padding: 20px; background: white; border-radius: 8px;">
        <p style="color: #2c1810;">Dear ${guest.name},</p>
        ${isAccepted
          ? `<p style="color: #2c1810;">Thank you for confirming your attendance at our wedding. We are delighted to celebrate this special day with you.</p>
             <p style="color: #2c1810;"><strong>Confirmed guests:</strong> ${rsvp.confirmed_count}</p>`
          : `<p style="color: #2c1810;">Thank you for letting us know. We will miss your presence on our special day and hope to celebrate with you soon.</p>`
        }
        <p style="color: #6b5a3e; font-style: italic;">With love and blessings,<br/>Nethmi &amp; Dasun</p>
      </div>
    </div>
  `

  try {
    await resend.emails.send({
      from: 'Nethmi & Dasun <onboarding@resend.dev>',
      to: guest.phone, // treat as email if it contains @
      subject: `Your RSVP Confirmation — Nethmi & Dasun's Wedding`,
      html,
    })
  } catch (error) {
    console.error('Failed to send guest confirmation:', error)
  }
}
