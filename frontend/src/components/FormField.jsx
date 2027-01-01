import { Link } from 'react-router-dom';

export function FormField({ id, label, required = false, error = '', fullWidth = false, children }) {
  return (
    <div className={`ss-field${fullWidth ? ' ss-field-full' : ''}${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>
        {label} {required && <span className="ss-req">*</span>}
      </label>
      {children}
      {error && <span className="ss-field-error">{error}</span>}
    </div>
  );
}

export function FormFeedback({ feedback }) {
  if (!feedback) return null;
  return (
    <div className="ss-form-feedback">
      <div
        className={`ss-alert ${feedback.type === 'success' ? 'ss-alert-success' : 'ss-alert-error'}`}
        role={feedback.type === 'success' ? 'status' : 'alert'}
      >
        <div>{feedback.message}</div>
        {feedback.type === 'success' && feedback.referenceCode && (
          <div style={{ marginTop: 8 }}>
            <Link to={`/track?ref=${encodeURIComponent(feedback.referenceCode)}`} style={{ fontWeight: 600, textDecoration: 'underline' }}>
              Track Request Status ({feedback.referenceCode}) &rarr;
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function HoneypotField({ value, onChange, idSuffix }) {
  return (
    <div className="ss-hp-field" aria-hidden="true">
      <label htmlFor={`ss_hp_website_${idSuffix}`}>Website</label>
      <input
        type="text"
        id={`ss_hp_website_${idSuffix}`}
        name="ss_hp_website"
        value={value}
        onChange={onChange}
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}
