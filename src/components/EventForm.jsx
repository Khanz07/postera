import './EventForm.css'

const POSTER_STYLES = ['2D', 'Minimalist', '3D', 'Vintage', 'Modern', 'Illustration']
const TONES = ['Energetic', 'Motivational', 'Professional', 'Playful', 'Elegant']
const ENERGY_OPTIONS = ['High Energy', 'Calm', 'Balanced', 'Bold', 'Subtle']

export default function EventForm({ formData, errors, updateField, onSubmit, onRetry, isGenerating, platforms = [] }) {
  return (
    <form className="event-form" onSubmit={onSubmit} noValidate>
      <section className="form-section" aria-labelledby="section-event">
        <h2 id="section-event" className="form-section-title">Event details</h2>
      <div className="field">
        <label htmlFor="eventName">Event Name *</label>
        <input
          id="eventName"
          type="text"
          placeholder="Event Name"
          value={formData.eventName}
          onChange={(e) => updateField('eventName', e.target.value)}
          aria-invalid={!!errors.eventName}
          aria-describedby={errors.eventName ? 'eventName-error' : undefined}
        />
        {errors.eventName && <span id="eventName-error" className="error" role="alert">{errors.eventName}</span>}
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="eventDate">Event Date *</label>
          <input
            id="eventDate"
            type="date"
            value={formData.eventDate}
            onChange={(e) => updateField('eventDate', e.target.value)}
            aria-invalid={!!errors.eventDate}
            aria-describedby={errors.eventDate ? 'eventDate-error' : undefined}
          />
          {errors.eventDate && <span id="eventDate-error" className="error" role="alert">{errors.eventDate}</span>}
        </div>
        <div className="field">
          <label htmlFor="eventTime">Event Time *</label>
          <input
            id="eventTime"
            type="time"
            value={formData.eventTime}
            onChange={(e) => updateField('eventTime', e.target.value)}
            aria-invalid={!!errors.eventTime}
            aria-describedby={errors.eventTime ? 'eventTime-error' : undefined}
          />
          {errors.eventTime && <span id="eventTime-error" className="error" role="alert">{errors.eventTime}</span>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="eventDescription">Event Description *</label>
        <textarea
          id="eventDescription"
          placeholder="Brief event details or call to action"
          value={formData.eventDescription}
          onChange={(e) => updateField('eventDescription', e.target.value)}
          rows={3}
          aria-invalid={!!errors.eventDescription}
          aria-describedby={errors.eventDescription ? 'eventDescription-error' : undefined}
        />
        {errors.eventDescription && <span id="eventDescription-error" className="error" role="alert">{errors.eventDescription}</span>}
      </div>
      </section>

      <section className="form-section" aria-labelledby="section-style">
        <h2 id="section-style" className="form-section-title">Style & platform</h2>
      <div className="field">
        <label htmlFor="posterStyle">Poster Style</label>
        <select
          id="posterStyle"
          value={formData.posterStyle}
          onChange={(e) => updateField('posterStyle', e.target.value)}
        >
          {POSTER_STYLES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="platform">Platform</label>
        <select
          id="platform"
          value={formData.platform}
          onChange={(e) => updateField('platform', e.target.value)}
        >
          {platforms.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="primaryColor">Primary Color</label>
        <input
          id="primaryColor"
          type="color"
          value={formData.primaryColor}
          onChange={(e) => updateField('primaryColor', e.target.value)}
          className="color-input"
          aria-label="Choose primary color"
        />
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="tone">Tone</label>
          <select
            id="tone"
            value={formData.tone}
            onChange={(e) => updateField('tone', e.target.value)}
          >
            {TONES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="energy">Energy</label>
          <select
            id="energy"
            value={formData.energy}
            onChange={(e) => updateField('energy', e.target.value)}
          >
            {ENERGY_OPTIONS.map((e) => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>
        </div>
      </div>
      </section>

      {errors.submit && (
        <div className="submit-error-wrap">
          <p className="error submit-error" role="alert">{errors.submit}</p>
          {errors.submitRetry && onRetry && (
            <button type="button" className="retry-btn" onClick={onRetry} disabled={isGenerating}>
              {isGenerating ? 'Retrying…' : 'Retry'}
            </button>
          )}
        </div>
      )}

      <button type="submit" className="submit-btn" disabled={isGenerating}>
        {isGenerating ? 'Generating…' : 'Generate Poster Prompt'}
      </button>
    </form>
  )
}
