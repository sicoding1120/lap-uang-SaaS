import React from 'react';
import { Button } from '../ui/Button';
import './CTA.css';
import { useNavigate } from 'react-router-dom';

export const CTA: React.FC = () => {

  const navigate = useNavigate()
  return (
    <section className="cta section">
      <div className="container">
        <div className="cta__card">
          <div className="cta__content">
            <h2 className="cta__title">
              Siap Mengelola Keuangan dengan Lebih Baik?
            </h2>
            <p className="cta__subtitle">
              Mulai gratis hari ini. Tidak perlu kartu kredit, tidak ada biaya tersembunyi.
            </p>
            <div className="cta__actions">
              <Button variant="primary" size="lg" onClick={() => navigate('/register')}>
                Mulai Sekarang — Gratis
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Button>
              <p className="cta__note">Setup dalam 2 menit. Batalkan kapan saja.</p>
            </div>
          </div>

          <div className="cta__features">
            <div className="cta__feature">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Gratis selamanya untuk fitur dasar</span>
            </div>
            <div className="cta__feature">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Tidak perlu kartu kredit</span>
            </div>
            <div className="cta__feature">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Data aman & terenkripsi</span>
            </div>
          </div>

          {/* Background decoration */}
          <div className="cta__bg-circle cta__bg-circle--1"></div>
          <div className="cta__bg-circle cta__bg-circle--2"></div>
        </div>
      </div>
    </section>
  );
};
