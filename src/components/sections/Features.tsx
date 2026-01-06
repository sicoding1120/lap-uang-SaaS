import React from 'react';
import { Card } from '../ui/Card';
import './Features.css';

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 5v18M5 14h18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Catat Transaksi dengan Mudah',
    description: 'Tambahkan pemasukan dan pengeluaran dalam hitungan detik. Tidak perlu rumus, tidak perlu bingung.',
    color: 'primary'
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="4" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 10h20M10 10v14" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: 'Laporan Otomatis & Rapi',
    description: 'Laporan keuangan dibuat secara otomatis. Tinggal lihat, tidak perlu susun manual.',
    color: 'success'
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 8v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Hemat Waktu Berjam-jam',
    description: 'Waktu yang biasa habis untuk mengurus spreadsheet, sekarang bisa dipakai untuk hal lain.',
    color: 'warning'
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 20l6-6 4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 4h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Visualisasi yang Jelas',
    description: 'Grafik dan chart yang mudah dipahami. Lihat tren keuangan bisnis Anda dengan jelas.',
    color: 'primary'
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 24c5.523 0 10-4.477 10-10S19.523 4 14 4 4 8.477 4 14s4.477 10 10 10z" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 10v4l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Akses Real-time',
    description: 'Data selalu update. Cek kondisi keuangan kapan saja, dimana saja, dari perangkat apa saja.',
    color: 'success'
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 11h20" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 16h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Ringkasan Keuangan',
    description: 'Pahami pemasukan, pengeluaran, dan saldo dalam satu pandangan. Tidak ada yang tersembunyi.',
    color: 'warning'
  }
];

export const Features: React.FC = () => {
  return (
    <section className="features section" id="fitur">
      <div className="container">
        <div className="features__header">
          <span className="features__label">Fitur Utama</span>
          <h2 className="features__title">
            Semua yang Anda Butuhkan untuk <br />
            <span className="features__title-highlight">Kelola Keuangan</span>
          </h2>
          <p className="features__subtitle">
            Fitur-fitur yang dirancang untuk menyederhanakan pengelolaan keuangan bisnis Anda.
          </p>
        </div>

        <div className="features__grid">
          {features.map((feature, index) => (
            <Card key={index} variant="elevated" padding="lg" className="features__card">
              <div className={`features__icon features__icon--${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="features__card-title">{feature.title}</h3>
              <p className="features__card-description">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
