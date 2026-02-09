import { describe, it, expect } from 'vitest'
import { generatePromptFromTemplate } from './promptGenerator'

describe('generatePromptFromTemplate', () => {
  it('replaces all placeholders with form values', () => {
    const template = 'Event: {{eventName}} on {{eventDate}} at {{eventTime}}.'
    const formData = {
      eventName: 'Meetup',
      eventDate: '2025-03-01',
      eventTime: '14:00',
    }
    expect(generatePromptFromTemplate(template, formData)).toBe(
      'Event: Meetup on 2025-03-01 at 14:00.'
    )
  })

  it('replaces repeated placeholders', () => {
    const template = '{{primaryColor}} and {{primaryColor}}'
    const formData = { primaryColor: '#ff0000' }
    expect(generatePromptFromTemplate(template, formData)).toBe(
      '#ff0000 and #ff0000'
    )
  })

  it('leaves unknown placeholders as-is', () => {
    const template = 'Hello {{eventName}} and {{unknownKey}}'
    const formData = { eventName: 'World' }
    expect(generatePromptFromTemplate(template, formData)).toBe(
      'Hello World and {{unknownKey}}'
    )
  })

  it('handles missing formData keys as undefined', () => {
    const template = '{{eventName}}'
    const formData = {}
    expect(generatePromptFromTemplate(template, formData)).toBe('{{eventName}}')
  })

  it('converts numeric form values to string', () => {
    const template = 'Event: {{eventName}}'
    const formData = { eventName: 42 }
    expect(generatePromptFromTemplate(template, formData)).toBe('Event: 42')
  })

  it('handles empty template', () => {
    expect(generatePromptFromTemplate('', { eventName: 'X' })).toBe('')
  })

  it('handles template with no placeholders', () => {
    const template = 'Just plain text.'
    expect(generatePromptFromTemplate(template, {})).toBe('Just plain text.')
  })
})
