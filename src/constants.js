export const PLATFORMS = [
  { value: 'fb', label: 'FB' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'telegram', label: 'Telegram' },
]

export const DEFAULT_FORM_VALUES = {
  eventName: '',
  eventDate: '',
  eventTime: '',
  eventDescription: '',
  posterStyle: '2D',
  platform: 'fb',
  primaryColor: '#2563eb',
  tone: 'Energetic',
  energy: 'High Energy',
}

export const PLATFORM_LABELS = Object.fromEntries(
  PLATFORMS.map((p) => [p.value, p.label])
)
