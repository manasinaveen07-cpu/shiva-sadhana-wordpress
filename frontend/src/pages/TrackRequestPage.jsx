import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { submissionService } from '../services/submissionService.js';
import { formatINR } from '../utils/formatters.js';

const STEPS = ['new', 'contacted', 'confirmed', 'completed'];

export default function TrackRequestPage() {
  const [searchParams] = useSearchParams();
  const [refInput, setRefInput] = useState(searchParams.get('ref') || '');
  const [record, setRecord] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleTrack(e) {
    e.preventDefault();
    const cleaned = refInput.trim().toUpperCase();
    if (!cleaned) {
      setError('Please enter your reference code (e.g. SS-A1B2C3D4).');
      return;
    }

    setLoading(true);
    setError('');
    setRecord(null);
    try {
      const res = await submissionService.trackByRef(cleaned);
      setRecord(res.data);
    } catch (err) {
      setError(err.message || 'Unable to locate this reference code.');
    } finally {
      setLoading(false);
    }
  }

  const activeIdx = record ? STEPS.indexOf(record.status) : -1;

  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Live Booking & Enquiry Tracker"
        title="Track Your Request"
        subtitle="Enter your Shiva Sadhana reference code (SS-XXXXXXXX) to check live arrangement status."
      />

      <section className="ss-section">
        <div className="ss-container ss-container-narrow">
          <div className="ss-form-card">
            <form onSubmit={handleTrack} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <input
                type="text"
                placeholder="Enter Reference Code (e.g. SS-A1B2C3D4)"
                value={refInput}
                onChange={(e) => setRefInput(e.target.value)}
                style={{
                  flex: 1,
                  minWidth: 220,
                  padding: '12px 16px',
                  borderRadius: 'var(--ss-radius-sm)',
                  border: '1px solid var(--ss-border)',
                  background: 'var(--ss-ivory)',
                }}
              />
              <button type="submit" className="ss-btn ss-btn-primary" disabled={loading}>
                {loading ? 'Checking...' : 'Check Status'}
              </button>
            </form>

            {error && <div className="ss-alert ss-alert-error" style={{ marginTop: 18, marginBottom: 0 }}>{error}</div>}

            {record && (
              <div style={{ marginTop: 28, paddingTop: 22, borderTop: '1px solid var(--ss-border-soft)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <span className="ss-eyebrow">{record.type_label}</span>
                    <h3 style={{ marginBottom: 4 }}>Reference: {record.reference_code}</h3>
                  </div>
                  {Number(record.calculated_total) > 0 && (
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ss-muted)' }}>Estimated Services Total</div>
                      <strong style={{ fontSize: '1.25rem', color: 'var(--ss-earth)' }}>
                        {formatINR(record.calculated_total)}
                      </strong>
                    </div>
                  )}
                </div>

                {record.status === 'cancelled' ? (
                  <div className="ss-alert ss-alert-error" style={{ marginTop: 16 }}>
                    Status: <strong>Cancelled</strong>. Contact team@shivasadhana.in if you need assistance.
                  </div>
                ) : (
                  <div className="ss-tracker-steps">
                    {STEPS.map((step, idx) => (
                      <div key={step} className={`ss-tracker-step${idx <= activeIdx ? ' is-active' : ''}`}>
                        <div style={{ textTransform: 'capitalize' }}>{step}</div>
                      </div>
                    ))}
                  </div>
                )}

                <p style={{ fontSize: '0.84rem', color: 'var(--ss-muted)', marginBottom: 0 }}>
                  Submitted: {record.created_at} &middot; Last Updated: {record.updated_at}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
