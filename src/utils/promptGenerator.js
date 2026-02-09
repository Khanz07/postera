/**
 * Replaces {{key}} placeholders in a template with form values.
 */
export function generatePromptFromTemplate(template, formData) {
  const mapping = {
    posterStyle: formData.posterStyle,
    artStyle: formData.posterStyle,
    tone: formData.tone,
    energy: formData.energy,
    primaryColor: formData.primaryColor,
    platform: formData.platform,
    eventName: formData.eventName,
    eventDate: formData.eventDate,
    eventTime: formData.eventTime,
    eventDescription: formData.eventDescription,
  }

  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    return mapping[key] != null ? String(mapping[key]) : `{{${key}}}`
  })
}
