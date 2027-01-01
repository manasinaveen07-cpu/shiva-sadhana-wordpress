import { useState } from 'react';
import { submissionService } from '../services/submissionService.js';

export function useFormSubmission() {
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  function clearFieldError(name) {
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  }

  async function submit(payload, clientValidator, onSuccess) {
    setFeedback(null);
    const localErrors = clientValidator ? clientValidator(payload) : {};
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setFeedback({ type: 'error', message: 'Please review the highlighted fields and try again.' });
      return false;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const res = await submissionService.submitForm(payload);
      setFeedback({ type: 'success', message: res.data.message, referenceCode: res.data.reference_code });
      if (onSuccess) onSuccess(res.data);
      return true;
    } catch (err) {
      setFieldErrors(err.fields || {});
      setFeedback({ type: 'error', message: err.message || 'Unable to submit your request.' });
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  return {
    submitting,
    fieldErrors,
    feedback,
    clearFieldError,
    submit,
    setFieldErrors,
    setFeedback,
  };
}
