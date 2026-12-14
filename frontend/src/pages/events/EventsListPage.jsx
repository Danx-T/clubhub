import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../services/api.js';

function formatIsoDateTr(dateStr) {
  if (!dateStr) return '—';
  const parts = String(dateStr).split('-');
  return parts.length === 3 ? `${parts[2]}.${parts[1]}.${parts[0]}` : dateStr;
}

export default function EventsListPage() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/events');
      setEvents(data.events || []);
    } catch (err) {
      setError(err.message || 'Etkinlikler yüklenemedi.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const handleRegister = async (eventId) => {
    setError('');
    setSuccess('');
    setBusyId(eventId);
    try {
      const res = await apiRequest(`/events/${eventId}/register`, { method: 'POST' });
      setSuccess(res.message || 'Etkinliğe kaydınız alındı.');
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === eventId
            ? {
                ...ev,
                registered_count: res.registered_count,
                my_registration: res.registration,
              }
            : ev
        )
      );
    } catch (err) {
      setError(err.message || 'Kayıt işlemi tamamlanamadı.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCancel = async (eventId) => {
    setError('');
    setSuccess('');
    setBusyId(eventId);
    try {
      const res = await apiRequest(`/events/${eventId}/register`, { method: 'DELETE' });
      setSuccess('Etkinlik kaydınız iptal edildi.');
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === eventId
            ? {
                ...ev,
                registered_count: res.registered_count,
                my_registration: res.registration,
              }
            : ev
        )
      );
    } catch (err) {
      setError(err.message || 'Kayıt iptal edilemedi.');
    } finally {
      setBusyId(null);
    }
  };

  const filteredEvents = events.filter((ev) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      ev.title.toLowerCase().includes(q) ||
      (ev.location || '').toLowerCase().includes(q) ||
      (ev.clubs?.name || '').toLowerCase().includes(q)
    );
  });

  return (
    <main className="container page-content">
      <div className="page-header">
        <div>
          <h2>Yaklaşan Etkinlikler</h2>
          <p className="text-muted">
            Kulüp etkinliklerine tek tıkla kayıt olun veya kaydınızı anında iptal edin.
          </p>
        </div>
        <div className="inline-item">
          <input
            id="event-search"
            name="eventSearch"
            type="search"
            className="search-input"
            aria-label="Etkinlik veya kulüp ara"
            placeholder="Etkinlik veya kulüp ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Link to="/my-registrations" className="btn btn-secondary">
            Kayıtlarım
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {loading ? (
        <div className="card">Etkinlikler yükleniyor...</div>
      ) : error ? null : filteredEvents.length === 0 ? (
        <div className="card text-muted">
          {search.trim()
            ? 'Aramanıza uygun etkinlik bulunamadı.'
            : 'Henüz planlanmış kulüp etkinliği bulunmuyor.'}
        </div>
      ) : (
        <div className="card-grid" style={{ marginTop: '1rem' }}>
          {filteredEvents.map((ev) => {
            const isRegistered = ev.my_registration?.status === 'registered';
            return (
              <article key={ev.id} className="card club-card">
                <div>
                  <div className="card-title-row">
                    <span className="badge">{ev.clubs?.name || 'Kulüp Etkinliği'}</span>
                    {isRegistered && <span className="badge badge-success">✓ Kayıtlı</span>}
                  </div>

                  <h3 style={{ marginTop: '0.55rem' }}>{ev.title}</h3>
                  <p className="text-muted" style={{ marginTop: '0.35rem', fontSize: '0.88rem' }}>
                    <strong>Tarih:</strong> {formatIsoDateTr(ev.event_date)} •{' '}
                    <strong>Saat:</strong> {String(ev.event_time || '').slice(0, 5)}
                    <br />
                    <strong>Yer:</strong> {ev.location}
                  </p>

                  {ev.description && (
                    <p className="text-muted" style={{ marginTop: '0.5rem' }}>
                      {ev.description}
                    </p>
                  )}

                  <div className="chip-row">
                    <span className="chip">Kayıtlı Katılımcı: {ev.registered_count ?? 0}</span>
                  </div>
                </div>

                <div className="club-card-footer">
                  {isRegistered ? (
                    <button
                      type="button"
                      className="btn btn-secondary btn-full"
                      disabled={busyId === ev.id}
                      onClick={() => handleCancel(ev.id)}
                    >
                      {busyId === ev.id ? 'İptal ediliyor...' : 'Kaydı İptal Et'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-full"
                      disabled={busyId === ev.id}
                      onClick={() => handleRegister(ev.id)}
                    >
                      {busyId === ev.id ? 'Kaydediliyor...' : 'Tek Tıkla Kayıt Ol'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
