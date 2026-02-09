# Postera – Analysis, revision & critique

## What matches the spec

- **Phase 1**: Vite + React, correct scripts, `/public` (with prompts), `/src`, `/dist` build output.
- **Phase 2**: All required form fields (event name, date, time, description, poster style, platform, primary color, tone, energy); state with `useState`; basic validation for required fields.
- **Phase 3**: Prompt built from user input; templates in `/public/prompts/` fetched by platform; preview shown after generation.
- **Phase 4**: Read-only prompt textarea, “Copy Prompt” button, platform suggestions list.
- **Phase 5**: Build succeeds, `netlify.toml` with `publish = "dist"` and SPA redirects.
- **Responsiveness**: `clamp()` for spacing/typography, grid + `@media (max-width: 480px)` for form rows.

---

## Issues found and revisions

### 1. Bug: Submit error wipes field errors

**Location**: `App.jsx` – `handleSubmit` catch block.

**Problem**: On template fetch failure we do `setErrors({ submit: '...' })`, which replaces the whole `errors` object. Any existing field validation errors (e.g. “Event name is required”) disappear, so the user loses that feedback.

**Fix**: Merge with previous state, e.g. `setErrors(prev => ({ ...prev, submit: '...' }))`.

---

### 2. Submit error not cleared on retry

**Problem**: After a failed submit, the submit error message stays. If the user fixes fields and submits again, the old “Failed to load prompt template” can still show even when the new request succeeds.

**Fix**: Clear the submit error at the start of each submit attempt (e.g. when handling submit, before or after validation), using a merge so other errors are preserved.

---

### 3. Unstable `updateField` callback

**Location**: `App.jsx` – `useCallback(..., [errors])`.

**Problem**: `updateField` depends on `errors`. Every time `validate()` runs it updates `errors`, so `updateField` is recreated and any child that receives it may re-render unnecessarily.

**Fix**: When clearing a field error in `updateField`, use the functional form `setErrors(prev => ({ ...prev, [name]: '' }))`. Then remove `errors` from the dependency array so `updateField` is stable.

---

### 4. Template wording for primary color

**Location**: `public/prompts/*.txt`.

**Problem**: Template says “with a {{primaryColor}} as the theme color”. With `primaryColor` = `#2563eb` that becomes “with a #2563eb as the theme color”, which is awkward (“a” before a hex code).

**Fix**: Change to “with {{primaryColor}} as the theme color” in all prompt templates.

---

### 5. Copy-to-clipboard failure feedback

**Location**: `PromptPreview.jsx` – `copyToClipboard` catch block.

**Problem**: If `navigator.clipboard.writeText` fails (e.g. insecure context, permission denied), we only set `copied` to false. The user gets no explicit “Copy failed” message.

**Improvement**: Optional: add a short-lived “Copy failed” state or message when the catch runs (and keep it minimal so we don’t overengineer).

---

### 6. Unused dependency: react-router-dom

**Problem**: `react-router-dom` is installed and the app is wrapped in `BrowserRouter`, but there are no routes or navigation. The spec listed it as a dependency; for the current single-page flow it’s unused.

**Fix applied**: Removed `react-router-dom` dependency and `BrowserRouter` wrapper from `main.jsx` to reduce bundle size; no routes were in use.

---

## Summary (revisions applied)

- **Correctness**: Submit error now merges with existing errors (`setErrors(prev => ({ ...prev, submit: '...' }))`). Submit error is cleared at the start of each submit attempt.
- **Stability**: `updateField` is stable: it uses functional `setErrors` to clear the field error and has an empty dependency array.
- **Copy**: All three prompt templates now say “with {{primaryColor}} as the theme color” (removed “a”).
- **UX**: Copy button shows “Copy failed” for 2s when clipboard API throws; status resets after 2s.
- **Cleanup**: `react-router-dom` removed (no routes in use); smaller bundle.

---

## Second pass: consistency, a11y, edge cases

### 7. Duplicate platform data (consistency)

**Problem**: Platform names appear in four places: `PLATFORM_SUGGESTIONS` in App, `PLATFORMS` in EventForm, `platformLabels` in handleSubmit, and template filenames. Adding a platform requires editing all four; they can drift.

**Fix**: Define platforms once in App (value + label), pass to EventForm for the dropdown and derive `platformLabels` and suggestion list from it.

### 8. Error messages and screen readers (a11y)

**Problem**: Inputs have `aria-invalid` but the error text that appears isn’t associated with the control, so screen readers may not announce the error when it appears.

**Fix**: Give each error element a stable `id` and set `aria-describedby` on the input to that id when there’s an error (and optionally when no error to avoid stale descriptions).

### 9. Copy button: multiple timeouts (edge case)

**Problem**: If the user clicks “Copy” again before the 2s status reset, we schedule another timeout. Multiple timeouts can leave the status flickering or clearing at the wrong time.

**Fix**: Store the timeout in a ref and clear the previous timeout before setting a new one.

---

## Second-pass revisions applied

- **Platforms**: Single `PLATFORMS` array in App; passed to EventForm for options and to PromptPreview as labels; `platformLabels` in submit derived via `Object.fromEntries(PLATFORMS.map(...))`. Adding a platform now only requires one constant + one template file.
- **A11y**: Each validated input has `aria-describedby` pointing to an error element when invalid; error spans have stable `id`s and `role="alert"` so screen readers announce errors.
- **Copy timeouts**: `PromptPreview` uses a ref for the status timeout, clears it on new copy click and on unmount, so repeated clicks don’t stack timeouts.
