import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import './Auth.css';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
      setIsLoading(true);
      alert("ini hanya simulasi login data anda akan tetap aman karena tidak tersimpan ke data center manapun")
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      alert('Login berhasil!, ');
    }, 1500);
  };

  return (
    <div className="auth">
      <div className="auth__container">
        {/* Left Side - Branding */}
        <div className="auth__branding">
          <Link to="/" className="auth__logo">
            <div className="auth__logo-icon">
              <svg width="40" height="40" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="28" height="28" rx="6" fill="url(#logo-gradient-auth)"/>
                <path d="M8 10h12M8 14h8M8 18h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="logo-gradient-auth" x1="0" y1="0" x2="28" y2="28">
                    <stop stopColor="#3B82F6"/>
                    <stop offset="1" stopColor="#1D4ED8"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span>Laporan Keuangan</span>
          </Link>

          <div className="auth__branding-content">
            <h1>Selamat Datang Kembali!</h1>
            <p>Kelola keuangan bisnis Anda dengan mudah dan efisien. Akses dashboard Anda untuk melihat laporan terkini.</p>
            
            <div className="auth__features">
              <div className="auth__feature">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span>Data aman & terenkripsi</span>
              </div>
              <div className="auth__feature">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span>Akses dari mana saja</span>
              </div>
              <div className="auth__feature">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span>Laporan otomatis real-time</span>
              </div>
            </div>
          </div>

          <div className="auth__branding-decoration">
            <div className="auth__circle auth__circle--1"></div>
            <div className="auth__circle auth__circle--2"></div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth__form-wrapper">
          <div className="auth__form-container">
            <div className="auth__form-header">
              <h2>Masuk ke Akun Anda</h2>
              <p>Masukkan email dan password untuk melanjutkan</p>
            </div>

            <form onSubmit={handleSubmit} className="auth__form">
              <div className="auth__input-group">
                <label htmlFor="email">Email</label>
                <div className="auth__input-wrapper">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="auth__input-icon">
                    <path d="M2.5 5.833l6.174 4.115a2.5 2.5 0 002.652 0L17.5 5.833M4.167 15h11.666A1.667 1.667 0 0017.5 13.333V6.667A1.667 1.667 0 0015.833 5H4.167A1.667 1.667 0 002.5 6.667v6.666A1.667 1.667 0 004.167 15z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    required
                  />
                </div>
              </div>

              <div className="auth__input-group">
                <div className="auth__label-row">
                  <label htmlFor="password">Password</label>
                  <a href="#" className="auth__forgot-link">Lupa password?</a>
                </div>
                <div className="auth__input-wrapper">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="auth__input-icon">
                    <path d="M5.833 9.167V6.667a4.167 4.167 0 118.334 0v2.5M4.167 9.167h11.666c.92 0 1.667.746 1.667 1.666v5.834c0 .92-.746 1.666-1.667 1.666H4.167c-.92 0-1.667-.746-1.667-1.666v-5.834c0-.92.746-1.666 1.667-1.666z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    required
                  />
                  <button
                    type="button"
                    className="auth__password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M2.5 10s2.5-5 7.5-5 7.5 5 7.5 5-2.5 5-7.5 5-7.5-5-7.5-5z" stroke="currentColor" strokeWidth="1.5"/>
                        <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M3 3l14 14M8.5 8.5a2.5 2.5 0 003.5 3.5M4.5 7.5C3.5 8.5 2.5 10 2.5 10s2.5 5 7.5 5c1 0 1.9-.2 2.7-.5M17.5 10s-1-2-3-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="auth__remember">
                <label className="auth__checkbox">
                  <input type="checkbox" />
                  <span className="auth__checkbox-mark"></span>
                  <span>Ingat saya di perangkat ini</span>
                </label>
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                size="lg" 
                className="auth__submit-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="auth__spinner"></span>
                    Memproses...
                  </>
                ) : (
                  'Masuk'
                )}
              </Button>

              <div className="auth__divider">
                <span>atau masuk dengan</span>
              </div>

              <div className="auth__social-buttons">
                <button type="button" className="auth__social-btn">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M18.171 8.368h-.754v-.035H10v3.334h4.709A4.998 4.998 0 015 10a5 5 0 015-5c1.275 0 2.434.48 3.317 1.267l2.357-2.357A8.295 8.295 0 0010 1.667a8.333 8.333 0 100 16.666 8.333 8.333 0 008.171-9.965z" fill="#FFC107"/>
                    <path d="M2.628 6.121l2.74 2.009A4.998 4.998 0 0110 5c1.275 0 2.434.48 3.317 1.267l2.357-2.357A8.295 8.295 0 0010 1.667 8.329 8.329 0 002.628 6.12z" fill="#FF3D00"/>
                    <path d="M10 18.333a8.294 8.294 0 005.587-2.163l-2.579-2.183A4.963 4.963 0 0110 15a4.998 4.998 0 01-4.701-3.306l-2.717 2.092A8.328 8.328 0 0010 18.333z" fill="#4CAF50"/>
                    <path d="M18.171 8.368h-.754v-.035H10v3.334h4.709a5.015 5.015 0 01-1.701 2.32l2.58 2.183c-.183.166 2.745-2.003 2.745-6.17 0-.559-.055-1.104-.162-1.632z" fill="#1976D2"/>
                  </svg>
                  Google
                </button>
              </div>
            </form>

            <div className="auth__footer">
              <p>Belum punya akun? <Link to="/register">Daftar Gratis</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
