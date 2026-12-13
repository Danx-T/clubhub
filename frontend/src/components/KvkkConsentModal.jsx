import React, { useEffect, useState } from 'react';
import { apiRequest } from '../services/api.js';

const KVKK_NOTICE_TR = {
  law: '6698 Sayılı Kişisel Verilerin Korunması Kanunu (KVKK)',
  hostingRegion: 'Supabase Bulut — Avrupa Birliği (eu-central-1, Frankfurt)',
  collectedPersonalData: ['Ad Soyad', 'E-posta Adresi'],
  excludedPersonalData: ['TC Kimlik No', 'Telefon Numarası', 'Adres', 'Öğrenci Numarası'],
  rights: [
    'Yalnızca kulüp üyeliği, etkinlik kaydı ve anket katılımı için gerekli minimum kişisel veriler işlenir.',
    'Anketlerde yanıtınızın anonim mi yoksa hesabınıza bağlı mı olduğu her formda açıkça gösterilir.',
    'Hesap Ayarları üzerinden dilediğiniz zaman hesabınızı ve kişisel verilerinizi kalıcı olarak silebilirsiniz.',
  ],
};

export default function KvkkConsentModal({ isOpen, onClose, onAccept }) {
  const [regionLabel, setRegionLabel] = useState(KVKK_NOTICE_TR.hostingRegion);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;

    apiRequest('/auth/kvkk-notice')
      .then((data) => {
        if (active && data?.hostingRegion) {
          const regionMatch = data.hostingRegion.match(/\(([^)]+)\)/);
          const code = regionMatch ? regionMatch[1] : 'eu-central-1';
          setRegionLabel(`Supabase Bulut — Avrupa Birliği (${code})`);
        }
      })
      .catch(() => {
        // Fallback to static Turkish EU region label
      });

    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="kvkk-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="kvkk-title">KVKK Aydınlatma Metni ve Açık Rıza</h2>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Kapat">
            ✕
          </button>
        </div>

        <div className="modal-body">
          <p className="text-muted">{KVKK_NOTICE_TR.law}</p>

          <div className="info-box">
            <strong>Veri Barındırma Bölgesi:</strong> {regionLabel}
          </div>

          <h3>Toplanan Minimum Kişisel Veriler</h3>
          <ul className="plain-list">
            {KVKK_NOTICE_TR.collectedPersonalData.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3>Toplanmayan Veriler</h3>
          <p className="text-muted">
            {KVKK_NOTICE_TR.excludedPersonalData.join(', ')} gibi gereksiz kişisel veriler
            kesinlikle talep edilmez.
          </p>

          <h3>Haklarınız ve Veri Güvenliği</h3>
          <ul className="plain-list">
            {KVKK_NOTICE_TR.rights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Kapat
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onAccept();
              onClose();
            }}
          >
            Okudum, Onaylıyorum
          </button>
        </div>
      </div>
    </div>
  );
}
