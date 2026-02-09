import { useState, useCallback, useRef, useEffect } from 'react'
import axios from 'axios'
import EventForm from './components/EventForm'
import PromptPreview from './components/PromptPreview'
import Footer from './components/Footer'
import { generatePromptFromTemplate } from './utils/promptGenerator'
import { PLATFORMS, DEFAULT_FORM_VALUES, PLATFORM_LABELS } from './constants'
import { analytics } from './analytics'
import './App.css'

export default function App() {
  const [formData, setFormData] = useState(DEFAULT_FORM_VALUES)
  const [errors, setErrors] = useState({})
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const resultRef = useRef(null)

  const updateField = useCallback((name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev))
    if (name === 'platform') analytics.platformSelected(value)
  }, [])

  const validate = useCallback(() => {
    const newErrors = {}
    if (!formData.eventName.trim()) newErrors.eventName = 'Event name is required'
    if (!formData.eventDate) newErrors.eventDate = 'Event date is required'
    if (!formData.eventTime) newErrors.eventTime = 'Event time is required'
    if (!formData.eventDescription.trim()) newErrors.eventDescription = 'Event description is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [formData])

  const loadTemplateAndGenerate = useCallback(async () => {
    const templatePath = `${import.meta.env.BASE_URL}prompts/${formData.platform}.txt`
    const { data: template } = await axios.get(templatePath, { responseType: 'text' })
    const dataWithLabels = { ...formData, platform: PLATFORM_LABELS[formData.platform] || formData.platform }
    return generatePromptFromTemplate(template, dataWithLabels)
  }, [formData])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    setErrors((prev) => (prev.submit ? { ...prev, submit: '', submitRetry: false } : prev))
    if (!validate()) return
    analytics.generateClicked()
    setIsGenerating(true)
    setGeneratedPrompt('')
    try {
      const prompt = await loadTemplateAndGenerate()
      setGeneratedPrompt(prompt)
      analytics.generateSuccess()
    } catch (err) {
      analytics.generateError()
      setErrors((prev) => ({
        ...prev,
        submit: 'Couldn’t load template. Check your connection and try again.',
        submitRetry: true,
      }))
    } finally {
      setIsGenerating(false)
    }
  }, [validate, loadTemplateAndGenerate])

  useEffect(() => {
    if (generatedPrompt && resultRef.current) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      resultRef.current.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }, [generatedPrompt])

  const handleRetry = useCallback(async () => {
    if (!validate()) return
    setErrors((prev) => ({ ...prev, submit: '', submitRetry: false }))
    analytics.generateClicked()
    setIsGenerating(true)
    try {
      const prompt = await loadTemplateAndGenerate()
      setGeneratedPrompt(prompt)
      analytics.generateSuccess()
    } catch (err) {
      analytics.generateError()
      setErrors((prev) => ({
        ...prev,
        submit: 'Couldn’t load template. Check your connection and try again.',
        submitRetry: true,
      }))
    } finally {
      setIsGenerating(false)
    }
  }, [validate, loadTemplateAndGenerate])

  return (
    <div className="app">
      <header className="header">
        <h1>Postera</h1>
        <p>Generate event poster prompts for AI design tools</p>
      </header>

      <main id="main" className="main" role="main">
        <EventForm
          formData={formData}
          errors={errors}
          updateField={updateField}
          onSubmit={handleSubmit}
          onRetry={handleRetry}
          isGenerating={isGenerating}
          platforms={PLATFORMS}
        />

        {isGenerating && !generatedPrompt && (
          <div className="loading-skeleton" aria-busy="true" aria-live="polite">
            <div className="loading-skeleton-title" />
            <div className="loading-skeleton-line" />
            <div className="loading-skeleton-line" />
            <div className="loading-skeleton-line short" />
          </div>
        )}

        {generatedPrompt && (
          <div ref={resultRef}>
            <PromptPreview
              prompt={generatedPrompt}
              platforms={PLATFORMS.map((p) => p.label)}
            />
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
