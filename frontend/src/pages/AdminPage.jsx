import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import { adminService } from '../services/adminService.js';
import { catalogService } from '../services/catalogService.js';
import { formatINR } from '../utils/formatters.js';

const TYPE_LABELS = {
  product_enquiry: 'Product Enquiries',
  travel_enquiry: 'Travel Enquiries',
  shraddha_kriya: 'Shraddha Kriya Bookings',
  accommodation: 'Accommodation Bookings',
  sadhana_squad: 'Sadhana Squad Applications',
  retreat_enquiry: 'Retreat Enquiries',
};

export default function AdminPage() {
  const [adminKey, setAdminKey] = useState('shiva-sadhana-dev-admin-key');
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('submissions');
  const [overview, setOverview] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [articles, setArticles] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [articleForm, setArticleForm] = useState({ title: '', category: 'Spirituality', excerpt: '', content: '' });
  const [ratesForm, setRatesForm] = useState(null);
  const [adminEmail, setAdminEmail] = useState('');
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  async function loadDashboard(key = adminKey, type = filterType, q = search) {
    setError('');
    try {
      const [ov, list, art] = await Promise.all([
        adminService.getOverview(key),
        adminService.listSubmissions(key, { type, search: q }),
        catalogService.getArticles(),
      ]);
      setOverview(ov.data);
      setRatesForm(ov.data.rates);
      setAdminEmail(ov.data.adminNotificationEmail || '');
      setSubmissions(list.data.items);
      setArticles(art.data.items || []);
      setAuthenticated(true);
    } catch (err) {
      setError(err.message || 'Unable to load admin dashboard.');
      setAuthenticated(false);
    }
  }

  async function handleUpdateSelected(e) {
    e.preventDefault();
    if (!selected) return;
    setStatusMsg('');
    try {
      const res = await adminService.updateSubmission(adminKey, selected.id, {
        status: selected.status,
        admin_notes: selected.admin_notes || '',
      });
      setSelected(res.data);
      setStatusMsg(`Updated ${res.data.reference_code}.`);
      loadDashboard(adminKey, filterType, search);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCreateArticle(e) {
    e.preventDefault();
    setStatusMsg('');
    setError('');
    try {
      const res = await adminService.createArticle(adminKey, articleForm);
      setArticleForm({ title: '', category: 'Spirituality', excerpt: '', content: '' });
      setStatusMsg(`Published article "${res.data.title}".`);
      loadDashboard(adminKey, filterType, search);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteArticle(id) {
    setStatusMsg('');
    setError('');
    try {
      await adminService.deleteArticle(adminKey, id);
      setStatusMsg('Article removed.');
      loadDashboard(adminKey, filterType, search);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSaveSettings(e) {
    e.preventDefault();
    setStatusMsg('');
    setError('');
    try {
      await adminService.updateSettings(adminKey, {
        adminNotificationEmail: adminEmail,
        shraddhaRates: ratesForm,
      });
      setStatusMsg('Settings and Shraddha Kriya rates saved.');
      loadDashboard(adminKey, filterType, search);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Operations & Content Overview"
        title="Shiva Sadhana Admin"
        subtitle="Manage bookings, publish new articles, configure Shraddha Kriya rates, and export CSV reports."
      />

      <section className="ss-section">
        <div className="ss-container">
          <div className="ss-form-card" style={{ marginBottom: 28 }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                loadDashboard();
              }}
              style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}
            >
              <label htmlFor="ss-admin-key" style={{ fontWeight: 600 }}>
                Admin API Key:
              </label>
              <input
                id="ss-admin-key"
                type="password"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                style={{ flex: 1, minWidth: 240, padding: '10px 14px', border: '1px solid var(--ss-border)', borderRadius: 'var(--ss-radius)' }}
              />
              <button type="submit" className="ss-btn ss-btn-primary ss-btn-sm">
                Connect Dashboard
              </button>
            </form>
            {error && <div className="ss-alert ss-alert-error" style={{ marginTop: 16, marginBottom: 0 }}>{error}</div>}
            {statusMsg && <div className="ss-alert ss-alert-success" style={{ marginTop: 16, marginBottom: 0 }}>{statusMsg}</div>}
          </div>

          {authenticated && overview && (
            <>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
                <button
                  type="button"
                  className={`ss-btn ss-btn-sm ${activeTab === 'submissions' ? 'ss-btn-primary' : 'ss-btn-outline'}`}
                  onClick={() => setActiveTab('submissions')}
                >
                  Bookings &amp; Enquiries
                </button>
                <button
                  type="button"
                  className={`ss-btn ss-btn-sm ${activeTab === 'articles' ? 'ss-btn-primary' : 'ss-btn-outline'}`}
                  onClick={() => setActiveTab('articles')}
                >
                  Articles CMS ({articles.length})
                </button>
                <button
                  type="button"
                  className={`ss-btn ss-btn-sm ${activeTab === 'settings' ? 'ss-btn-primary' : 'ss-btn-outline'}`}
                  onClick={() => setActiveTab('settings')}
                >
                  Settings &amp; Shraddha Rates
                </button>
              </div>

              {activeTab === 'submissions' && (
                <>
                  <div className="ss-grid ss-grid-3" style={{ marginBottom: 28 }}>
                    {Object.entries(TYPE_LABELS).map(([key, label]) => (
                      <div className="ss-card" key={key} style={{ padding: 20 }}>
                        <div style={{ fontSize: '0.85rem', color: 'var(--ss-muted)' }}>{label}</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 700, margin: '6px 0' }}>{overview.counts?.[key] || 0}</div>
                        <button
                          type="button"
                          className="ss-btn ss-btn-outline ss-btn-sm"
                          onClick={() => {
                            setFilterType(key);
                            loadDashboard(adminKey, key, search);
                          }}
                        >
                          Filter
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="ss-form-card">
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 18 }}>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <select
                          value={filterType}
                          onChange={(e) => {
                            setFilterType(e.target.value);
                            loadDashboard(adminKey, e.target.value, search);
                          }}
                          style={{ padding: '8px 12px', borderRadius: 'var(--ss-radius)', border: '1px solid var(--ss-border)' }}
                        >
                          <option value="">All Submission Types</option>
                          {Object.entries(TYPE_LABELS).map(([key, label]) => (
                            <option key={key} value={key}>{label}</option>
                          ))}
                        </select>
                        <input
                          type="text"
                          placeholder="Search name, email, ref..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          style={{ padding: '8px 12px', borderRadius: 'var(--ss-radius)', border: '1px solid var(--ss-border)' }}
                        />
                        <button type="button" className="ss-btn ss-btn-outline ss-btn-sm" onClick={() => loadDashboard()}>
                          Search
                        </button>
                      </div>
                      <a href={adminService.getExportUrl(adminKey, filterType)} className="ss-btn ss-btn-primary ss-btn-sm">
                        Export CSV
                      </a>
                    </div>

                    <table className="ss-cart-table">
                      <thead>
                        <tr>
                          <th>Reference</th>
                          <th>Type</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Total</th>
                          <th>Status</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {submissions.length === 0 ? (
                          <tr>
                            <td colSpan={7}>No submissions found yet.</td>
                          </tr>
                        ) : (
                          submissions.map((item) => (
                            <tr key={item.id}>
                              <td><strong>{item.reference_code}</strong></td>
                              <td>{TYPE_LABELS[item.submission_type] || item.submission_type}</td>
                              <td>{item.full_name}</td>
                              <td>{item.email}</td>
                              <td>{Number(item.calculated_total) > 0 ? formatINR(item.calculated_total) : '—'}</td>
                              <td>{item.status}</td>
                              <td>
                                <button type="button" className="ss-btn ss-btn-outline ss-btn-sm" onClick={() => setSelected(item)}>
                                  Inspect
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>

                    {selected && (
                      <form onSubmit={handleUpdateSelected} style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--ss-border)' }}>
                        <h3>Inspecting {selected.reference_code}</h3>
                        <pre style={{ background: 'var(--ss-ivory)', padding: 14, borderRadius: 'var(--ss-radius)', overflowX: 'auto', fontSize: '0.84rem' }}>
                          {JSON.stringify(selected.payload, null, 2)}
                        </pre>
                        <div className="ss-form-grid" style={{ marginTop: 14 }}>
                          <div className="ss-field">
                            <label htmlFor="ss-sel-status">Status</label>
                            <select
                              id="ss-sel-status"
                              value={selected.status}
                              onChange={(e) => setSelected((prev) => ({ ...prev, status: e.target.value }))}
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </div>
                          <div className="ss-field">
                            <label htmlFor="ss-sel-notes">Admin Notes</label>
                            <input
                              id="ss-sel-notes"
                              type="text"
                              value={selected.admin_notes || ''}
                              onChange={(e) => setSelected((prev) => ({ ...prev, admin_notes: e.target.value }))}
                            />
                          </div>
                        </div>
                        <div className="ss-form-submit-row">
                          <button type="submit" className="ss-btn ss-btn-primary ss-btn-sm">
                            Save Status
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </>
              )}

              {activeTab === 'articles' && (
                <div className="ss-form-card">
                  <h3>Publish New Article</h3>
                  <form onSubmit={handleCreateArticle} style={{ marginBottom: 28 }}>
                    <div className="ss-form-grid">
                      <div className="ss-field">
                        <label htmlFor="ss-art-title">Title <span className="ss-req">*</span></label>
                        <input
                          id="ss-art-title"
                          type="text"
                          value={articleForm.title}
                          onChange={(e) => setArticleForm((prev) => ({ ...prev, title: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="ss-field">
                        <label htmlFor="ss-art-cat">Category</label>
                        <input
                          id="ss-art-cat"
                          type="text"
                          value={articleForm.category}
                          onChange={(e) => setArticleForm((prev) => ({ ...prev, category: e.target.value }))}
                        />
                      </div>
                      <div className="ss-field ss-field-full">
                        <label htmlFor="ss-art-excerpt">Short Excerpt (Optional)</label>
                        <input
                          id="ss-art-excerpt"
                          type="text"
                          value={articleForm.excerpt}
                          onChange={(e) => setArticleForm((prev) => ({ ...prev, excerpt: e.target.value }))}
                        />
                      </div>
                      <div className="ss-field ss-field-full">
                        <label htmlFor="ss-art-content">Article Content <span className="ss-req">*</span></label>
                        <textarea
                          id="ss-art-content"
                          rows="5"
                          value={articleForm.content}
                          onChange={(e) => setArticleForm((prev) => ({ ...prev, content: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    <div className="ss-form-submit-row">
                      <button type="submit" className="ss-btn ss-btn-primary ss-btn-sm">
                        Publish Article
                      </button>
                    </div>
                  </form>

                  <h3>Published Articles</h3>
                  <table className="ss-cart-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {articles.map((art) => (
                        <tr key={art.id}>
                          <td>{art.title}</td>
                          <td>{art.category}</td>
                          <td>{art.published_at}</td>
                          <td>
                            <button type="button" className="ss-btn ss-btn-outline ss-btn-sm" onClick={() => handleDeleteArticle(art.id)}>
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'settings' && ratesForm && (
                <div className="ss-form-card">
                  <h3>Notification Email &amp; Shraddha Kriya Rates (INR)</h3>
                  <form onSubmit={handleSaveSettings}>
                    <div className="ss-form-grid">
                      <div className="ss-field ss-field-full">
                        <label htmlFor="ss-set-email">Admin Notification Email</label>
                        <input
                          id="ss-set-email"
                          type="email"
                          value={adminEmail}
                          onChange={(e) => setAdminEmail(e.target.value)}
                        />
                      </div>
                      <div className="ss-field">
                        <label htmlFor="ss-set-asthi">Asthi Visarjan (₹)</label>
                        <input
                          id="ss-set-asthi"
                          type="number"
                          value={ratesForm.asthi_visarjan}
                          onChange={(e) => setRatesForm((prev) => ({ ...prev, asthi_visarjan: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="ss-field">
                        <label htmlFor="ss-set-bhojan">5 Brahmin Bhojan (₹)</label>
                        <input
                          id="ss-set-bhojan"
                          type="number"
                          value={ratesForm.brahmin_bhojan_5}
                          onChange={(e) => setRatesForm((prev) => ({ ...prev, brahmin_bhojan_5: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="ss-field">
                        <label htmlFor="ss-set-gau">Gau Daan (₹)</label>
                        <input
                          id="ss-set-gau"
                          type="number"
                          value={ratesForm.gau_daan}
                          onChange={(e) => setRatesForm((prev) => ({ ...prev, gau_daan: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="ss-field">
                        <label htmlFor="ss-set-food-trad">Traditional Brahmin Bhojan Rate (₹)</label>
                        <input
                          id="ss-set-food-trad"
                          type="number"
                          value={ratesForm.food_traditional}
                          onChange={(e) => setRatesForm((prev) => ({ ...prev, food_traditional: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="ss-field">
                        <label htmlFor="ss-set-food-fam">Family Bhojan Rate (₹)</label>
                        <input
                          id="ss-set-food-fam"
                          type="number"
                          value={ratesForm.food_family_only}
                          onChange={(e) => setRatesForm((prev) => ({ ...prev, food_family_only: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="ss-field ss-field-full">
                        <label className="ss-choice-item">
                          <span className="ss-choice-left">
                            <input
                              type="checkbox"
                              checked={Boolean(Number(ratesForm.enable_food_pricing))}
                              onChange={(e) => setRatesForm((prev) => ({ ...prev, enable_food_pricing: e.target.checked ? 1 : 0 }))}
                            />
                            <span>Enable Food Arrangement Pricing in Calculator</span>
                          </span>
                        </label>
                      </div>
                    </div>
                    <div className="ss-form-submit-row">
                      <button type="submit" className="ss-btn ss-btn-primary ss-btn-sm">
                        Save Settings
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
