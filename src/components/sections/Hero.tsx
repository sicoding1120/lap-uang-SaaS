import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import './Hero.css';
import { DashboardPreview } from './DashboardPreview';

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  const handleDemoClick = () => {
    window.open('https://lap-uang-fe-tawny.vercel.app', '_blank');
  };

  return (
    <section className="hero">
      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            <span>Gratis untuk memulai</span>
          </div>
          
          <h1 className="hero__title">
            Laporan Keuangan <span className="hero__title-highlight">Tanpa Ribet</span>, Tanpa Spreadsheet
          </h1>
          
          <p className="hero__subtitle">
            Catat, kelola, dan pahami keuangan bisnis Anda dalam hitungan menit. 
            Otomatis, akurat, dan mudah dipahami siapa saja.
          </p>

          <div className="hero__cta">
            <Button variant="primary" size="lg" onClick={() => navigate('/register')}>
              Mulai Catat Keuangan
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Button>
            <Button variant="secondary" size="lg" onClick={handleDemoClick}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 7.5l4 2.5-4 2.5V7.5z" fill="currentColor"/>
              </svg>
              Lihat Demo
            </Button>
          </div>

          <div className="hero__trust">
            <div className="hero__trust-avatars">
              <img src="https://i.pravatar.cc/40?img=1" alt="" className="hero__trust-avatar" />
              <img src="https://i.pravatar.cc/40?img=2" alt="" className="hero__trust-avatar" />
              <img src="https://i.pravatar.cc/40?img=3" alt="" className="hero__trust-avatar" />
              <img src="https://i.pravatar.cc/40?img=4" alt="" className="hero__trust-avatar" />
            </div>
            <p className="hero__trust-text">
              <strong>500+</strong> pemilik usaha sudah menggunakan
            </p>
          </div>
        </div>

        <div className="hero__visual">
          <DashboardPreview />
        </div>
      </div>

      {/* Background decoration */}
      <div className="hero__bg-gradient"></div>
      <div className="hero__bg-grid"></div>
    </section>
  );
};
