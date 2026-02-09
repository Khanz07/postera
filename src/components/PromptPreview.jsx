import { useState, useRef, useEffect } from 'react'
import { analytics } from '../analytics'
import './PromptPreview.css'

export default function PromptPreview({ prompt, platforms }) {
  const [copyStatus, setCopyStatus] = useState(null) // null | 'copied' | 'failed'
  const statusTimeoutRef = useRef(null)
  const copyBtnRef = useRef(null)

  useEffect(() => () => {
    if (statusTimeoutRef.current) clearTimeout(statusTimeoutRef.current)
  }, [])

  useEffect(() => {
    copyBtnRef.current?.focus({ preventScroll: true })
  }, [])

  const copyToClipboard = async () => {
    analytics.copyClicked()
    if (statusTimeoutRef.current) {
      clearTimeout(statusTimeoutRef.current)
      statusTimeoutRef.current = null
    }
    try {
      await navigator.clipboard.writeText(prompt)
      setCopyStatus('copied')
      analytics.copySuccess()
      statusTimeoutRef.current = setTimeout(() => {
        statusTimeoutRef.current = null
        setCopyStatus(null)
      }, 2000)
    } catch {
      analytics.copyFailed()
      setCopyStatus('failed')
      statusTimeoutRef.current = setTimeout(() => {
        statusTimeoutRef.current = null
        setCopyStatus(null)
      }, 2000)
    }
  }

  return (
    <section className="prompt-preview" aria-label="Generated prompt">
      <h2 className="prompt-preview-title">Result</h2>
      <div className="prompt-box">
        <textarea
          value={prompt}
          readOnly
          rows={12}
          className="prompt-textarea"
          aria-label="Generated prompt text"
        />
        <button
          ref={copyBtnRef}
          type="button"
          className="copy-btn"
          onClick={copyToClipboard}
          aria-label="Copy prompt to clipboard"
        >
          {copyStatus === 'copied' ? 'Copied!' : copyStatus === 'failed' ? 'Copy failed' : 'Copy Prompt'}
        </button>
      </div>
      <div className="platform-suggestions">
        <p>Your optimized poster prompt is ready! Use it on the following platforms:</p>
        <ul>
          {platforms.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
