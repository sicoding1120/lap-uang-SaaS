import React from 'react';
import './ProblemSolution.css';

const problems = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Data Tersebar',
    description: 'Catatan keuangan di banyak tempat: spreadsheet, notes, kertas. Sulit melacak semua.'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Rawan Kesalahan',
    description: 'Rumus Excel yang salah ketik bisa bikin laporan berantakan. Satu error, semua kena.'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 21a9 9 0 110-18 9 9 0 010 18z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Sulit Dipahami',
    description: 'Laporan keuangan yang rumit membuat Anda bingung mengambil keputusan bisnis.'
  }
];

const solutions = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Satu Tempat',
    description: 'Semua data keuangan terpusat di satu platform. Akses dari mana saja, kapan saja.'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Otomatis & Akurat',
    description: 'Perhitungan otomatis tanpa rumus manual. Tidak ada lagi human error.'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M12 21a9 9 0 110-18 9 9 0 010 18z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Mudah Dipahami',
    description: 'Dashboard visual yang jelas. Pahami kondisi keuangan bisnis dalam sekali lihat.'
  }
];

export const ProblemSolution: React.FC = () => {
  return (
    <section className="problem-solution section" id="cara-kerja">
      <div className="container">
        <div className="problem-solution__header">
          <span className="problem-solution__label">Masalah & Solusi</span>
          <h2 className="problem-solution__title">
            Kenapa Spreadsheet <span className="problem-solution__strikethrough">Tidak Cukup</span> untuk Bisnis Anda
          </h2>
          <p className="problem-solution__subtitle">
            Banyak pemilik usaha menghabiskan waktu berjam-jam mengurus laporan keuangan. 
            Padahal, ada cara yang lebih baik.
          </p>
        </div>

        <div className="problem-solution__grid">
          {/* Problems */}
          <div className="problem-solution__column">
            <div className="problem-solution__column-header problem-solution__column-header--problem">
              <span className="problem-solution__column-icon">✕</span>
              <span>Masalah yang Sering Dialami</span>
            </div>
            <div className="problem-solution__items">
              {problems.map((problem, index) => (
                <div key={index} className="problem-solution__item problem-solution__item--problem">
                  <div className="problem-solution__item-icon">
                    {problem.icon}
                  </div>
                  <div className="problem-solution__item-content">
                    <h4>{problem.title}</h4>
                    <p>{problem.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div className="problem-solution__arrow">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path d="M16 24h16m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Solutions */}
          <div className="problem-solution__column">
            <div className="problem-solution__column-header problem-solution__column-header--solution">
              <span className="problem-solution__column-icon">✓</span>
              <span>Solusi dari Laporan Keuangan</span>
            </div>
            <div className="problem-solution__items">
              {solutions.map((solution, index) => (
                <div key={index} className="problem-solution__item problem-solution__item--solution">
                  <div className="problem-solution__item-icon">
                    {solution.icon}
                  </div>
                  <div className="problem-solution__item-content">
                    <h4>{solution.title}</h4>
                    <p>{solution.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
