import React from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="/" className="footer__logo">
              <div className="footer__logo-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <rect width="28" height="28" rx="6" fill="url(#footer-logo-gradient)"/>
                  <path d="M8 10h12M8 14h8M8 18h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="footer-logo-gradient" x1="0" y1="0" x2="28" y2="28">
                      <stop stopColor="#3B82F6"/>
                      <stop offset="1" stopColor="#1D4ED8"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span>Laporan Keuangan</span>
            </a>
            <p className="footer__description">
              Solusi laporan keuangan sederhana untuk pemilik usaha kecil dan individu.
            </p>
          </div>

          <div className="footer__links">
            <h4>Produk</h4>
            <ul>
              <li><a href="#fitur">Fitur</a></li>
              <li><a href="#harga">Harga</a></li>
              <li><a href="#demo">Demo</a></li>
            </ul>
          </div>

          <div className="footer__links">
            <h4>Perusahaan</h4>
            <ul>
              <li><a href="#tentang">Tentang Kami</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#kontak">Kontak</a></li>
            </ul>
          </div>

          <div className="footer__links">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privasi">Kebijakan Privasi</a></li>
              <li><a href="#syarat">Syarat & Ketentuan</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2024 Laporan Keuangan. Hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};
