import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import './Auth.css';

export const Register: React.FC = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        businessName: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [agreeTerms, setAgreeTerms] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!agreeTerms) {
            alert('Anda harus menyetujui syarat dan ketentuan');
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            alert('Password tidak cocok');
            return;
        }
        alert("ini hanya simulasi register data anda akan tetap aman karena tidak tersimpan ke data center manapun")
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            alert('Pendaftaran berhasil! Silakan cek email Anda untuk verifikasi.');
        }, 1500);
    };

    const getPasswordStrength = (password: string) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    };

    const passwordStrength = getPasswordStrength(formData.password);

    return (
        <div className="auth">
            <div className="auth__container">
                {/* Left Side - Branding */}
                <div className="auth__branding auth__branding--register">
                    <Link to="/" className="auth__logo">
                        <div className="auth__logo-icon">
                            <svg width="40" height="40" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="28" height="28" rx="6" fill="url(#logo-gradient-reg)" />
                                <path d="M8 10h12M8 14h8M8 18h10" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                <defs>
                                    <linearGradient id="logo-gradient-reg" x1="0" y1="0" x2="28" y2="28">
                                        <stop stopColor="#3B82F6" />
                                        <stop offset="1" stopColor="#1D4ED8" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <span>Laporan Keuangan</span>
                    </Link>

                    <div className="auth__branding-content">
                        <h1>Mulai Perjalanan Anda</h1>
                        <p>Bergabung dengan ribuan pemilik usaha yang sudah menggunakan platform kami untuk mengelola keuangan bisnis mereka.</p>

                        <div className="auth__stats">
                            <div className="auth__stat">
                                <span className="auth__stat-value">500+</span>
                                <span className="auth__stat-label">Pengguna Aktif</span>
                            </div>
                            <div className="auth__stat">
                                <span className="auth__stat-value">99.9%</span>
                                <span className="auth__stat-label">Uptime</span>
                            </div>
                            <div className="auth__stat">
                                <span className="auth__stat-value">24/7</span>
                                <span className="auth__stat-label">Support</span>
                            </div>
                        </div>

                        <div className="auth__testimonial">
                            <p>"Platform ini sangat membantu bisnis saya berkembang. Laporan keuangan jadi lebih mudah dipahami!"</p>
                            <div className="auth__testimonial-author">
                                <img src="https://i.pravatar.cc/40?img=5" alt="User" />
                                <div>
                                    <strong>Budi Santoso</strong>
                                    <span>Owner, Warung Makan Sederhana</span>
                                </div>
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
                    <div className="auth__form-container auth__form-container--register">
                        <div className="auth__form-header">
                            <h2>Buat Akun Baru</h2>
                            <p>Daftar gratis dan mulai kelola keuangan bisnis Anda</p>
                        </div>

                        <form onSubmit={handleSubmit} className="auth__form">
                            <div className="auth__input-row">
                                <div className="auth__input-group">
                                    <label htmlFor="fullName">Nama Lengkap</label>
                                    <div className="auth__input-wrapper">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="auth__input-icon">
                                            <path d="M10 10a4.167 4.167 0 100-8.333A4.167 4.167 0 0010 10zM17.5 17.5c0-3.452-3.358-6.25-7.5-6.25s-7.5 2.798-7.5 6.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                        </svg>
                                        <input
                                            type="text"
                                            id="fullName"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            placeholder="Nama lengkap Anda"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="auth__input-group">
                                    <label htmlFor="businessName">Nama Bisnis</label>
                                    <div className="auth__input-wrapper">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="auth__input-icon">
                                            <path d="M3.333 17.5V6.667L10 2.5l6.667 4.167V17.5M3.333 17.5h13.334M3.333 17.5H1.667M16.667 17.5h1.666M6.667 10h6.666M6.667 13.333h6.666" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        <input
                                            type="text"
                                            id="businessName"
                                            name="businessName"
                                            value={formData.businessName}
                                            onChange={handleChange}
                                            placeholder="Nama usaha/bisnis"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="auth__input-group">
                                <label htmlFor="email">Email</label>
                                <div className="auth__input-wrapper">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="auth__input-icon">
                                        <path d="M2.5 5.833l6.174 4.115a2.5 2.5 0 002.652 0L17.5 5.833M4.167 15h11.666A1.667 1.667 0 0017.5 13.333V6.667A1.667 1.667 0 0015.833 5H4.167A1.667 1.667 0 002.5 6.667v6.666A1.667 1.667 0 004.167 15z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="nama@perusahaan.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="auth__input-group">
                                <label htmlFor="password">Password</label>
                                <div className="auth__input-wrapper">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="auth__input-icon">
                                        <path d="M5.833 9.167V6.667a4.167 4.167 0 118.334 0v2.5M4.167 9.167h11.666c.92 0 1.667.746 1.667 1.666v5.834c0 .92-.746 1.666-1.667 1.666H4.167c-.92 0-1.667-.746-1.667-1.666v-5.834c0-.92.746-1.666 1.667-1.666z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Minimal 8 karakter"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="auth__password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                <path d="M2.5 10s2.5-5 7.5-5 7.5 5 7.5 5-2.5 5-7.5 5-7.5-5-7.5-5z" stroke="currentColor" strokeWidth="1.5" />
                                                <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                                            </svg>
                                        ) : (
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                <path d="M3 3l14 14M8.5 8.5a2.5 2.5 0 003.5 3.5M4.5 7.5C3.5 8.5 2.5 10 2.5 10s2.5 5 7.5 5c1 0 1.9-.2 2.7-.5M17.5 10s-1-2-3-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                {formData.password && (
                                    <div className="auth__password-strength">
                                        <div className="auth__strength-bars">
                                            <div className={`auth__strength-bar ${passwordStrength >= 1 ? 'active' : ''}`}></div>
                                            <div className={`auth__strength-bar ${passwordStrength >= 2 ? 'active' : ''}`}></div>
                                            <div className={`auth__strength-bar ${passwordStrength >= 3 ? 'active' : ''}`}></div>
                                            <div className={`auth__strength-bar ${passwordStrength >= 4 ? 'active' : ''}`}></div>
                                        </div>
                                        <span className={`auth__strength-text auth__strength-text--${passwordStrength}`}>
                                            {passwordStrength <= 1 ? 'Lemah' : passwordStrength <= 2 ? 'Sedang' : passwordStrength <= 3 ? 'Kuat' : 'Sangat Kuat'}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="auth__input-group">
                                <label htmlFor="confirmPassword">Konfirmasi Password</label>
                                <div className="auth__input-wrapper">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="auth__input-icon">
                                        <path d="M5.833 9.167V6.667a4.167 4.167 0 118.334 0v2.5M4.167 9.167h11.666c.92 0 1.667.746 1.667 1.666v5.834c0 .92-.746 1.666-1.667 1.666H4.167c-.92 0-1.667-.746-1.667-1.666v-5.834c0-.92.746-1.666 1.667-1.666z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Ulangi password"
                                        required
                                    />
                                    {formData.confirmPassword && (
                                        <span className={`auth__match-indicator ${formData.password === formData.confirmPassword ? 'match' : 'no-match'}`}>
                                            {formData.password === formData.confirmPassword ? (
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                    <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            ) : (
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                    <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                                </svg>
                                            )}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="auth__remember">
                                <label className="auth__checkbox">
                                    <input
                                        type="checkbox"
                                        checked={agreeTerms}
                                        onChange={(e) => setAgreeTerms(e.target.checked)}
                                    />
                                    <span className="auth__checkbox-mark"></span>
                                    <span>Saya setuju dengan <a href="#">Syarat & Ketentuan</a> dan <a href="#">Kebijakan Privasi</a></span>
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
                                        Membuat Akun...
                                    </>
                                ) : (
                                    <>
                                        Daftar Sekarang
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </>
                                )}
                            </Button>

                            <div className="auth__divider">
                                <span>atau daftar dengan</span>
                            </div>

                            <div className="auth__social-buttons">
                                <button type="button" className="auth__social-btn">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M18.171 8.368h-.754v-.035H10v3.334h4.709A4.998 4.998 0 015 10a5 5 0 015-5c1.275 0 2.434.48 3.317 1.267l2.357-2.357A8.295 8.295 0 0010 1.667a8.333 8.333 0 100 16.666 8.333 8.333 0 008.171-9.965z" fill="#FFC107" />
                                        <path d="M2.628 6.121l2.74 2.009A4.998 4.998 0 0110 5c1.275 0 2.434.48 3.317 1.267l2.357-2.357A8.295 8.295 0 0010 1.667 8.329 8.329 0 002.628 6.12z" fill="#FF3D00" />
                                        <path d="M10 18.333a8.294 8.294 0 005.587-2.163l-2.579-2.183A4.963 4.963 0 0110 15a4.998 4.998 0 01-4.701-3.306l-2.717 2.092A8.328 8.328 0 0010 18.333z" fill="#4CAF50" />
                                        <path d="M18.171 8.368h-.754v-.035H10v3.334h4.709a5.015 5.015 0 01-1.701 2.32l2.58 2.183c-.183.166 2.745-2.003 2.745-6.17 0-.559-.055-1.104-.162-1.632z" fill="#1976D2" />
                                    </svg>
                                    Google
                                </button>
                            </div>
                        </form>

                        <div className="auth__footer">
                            <p>Sudah punya akun? <Link to="/login">Masuk</Link></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
