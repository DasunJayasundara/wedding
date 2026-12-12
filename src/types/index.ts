export interface Guest {
  id: string
  name: string
  token: string
  max_guests: number
  custom_message: string | null
  phone: string | null
  is_active: boolean
  invitation_sent: boolean
  invitation_sent_at: string | null
  created_at: string
  updated_at: string
  rsvp?: RSVPResponse | null
}

export interface RSVPResponse {
  id: string
  guest_id: string
  status: 'accepted' | 'declined' | 'pending'
  confirmed_count: number
  contact_number: string | null
  dietary_requirements: string | null
  message_to_couple: string | null
  attendee_names: string[]
  submitted_at: string
  updated_at: string
}

export interface AttendeeStats {
  total_invitations: number
  total_invited_guests: number
  total_accepted_invitations: number
  total_declined_invitations: number
  total_pending_invitations: number
  total_confirmed_attendees: number
  response_percentage: number
}

export interface WeddingSettings {
  id: string
  couple_name: string
  bride_name: string
  groom_name: string
  wedding_date: string
  venue_name: string
  hall_name: string
  venue_address: string
  venue_city: string
  poruwa_time: string
  reception_time: string | null
  dress_code: string | null
  rsvp_deadline: string | null
  google_maps_url: string
  venue_lat: number
  venue_lng: number
  notification_email: string | null
  notification_whatsapp: string | null
  email_notifications_enabled: boolean
  whatsapp_notifications_enabled: boolean
  music_enabled: boolean
  envelope_animation_enabled: boolean
}

export interface NotificationLog {
  id: string
  guest_id: string
  type: 'email' | 'whatsapp'
  status: 'sent' | 'failed'
  message: string
  created_at: string
}

export interface AdminSession {
  authenticated: boolean
  expires_at: string
}
