import React from 'react';
import './DashboardPreview.css';

export const DashboardPreview: React.FC = () => {
  return (
    <div className="dashboard-preview">
      <div className="dashboard-preview__window">
        <div className="dashboard-preview__header">
          <div className="dashboard-preview__dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="dashboard-preview__title">Dashboard</div>
        </div>

        <div className="dashboard-preview__content">
          {/* Summary Cards */}
          <div className="dashboard-preview__cards">
            <div className="dashboard-preview__card dashboard-preview__card--income">
              <div className="dashboard-preview__card-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4v12m0-12l4 4m-4-4L6 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="dashboard-preview__card-content">
                <span className="dashboard-preview__card-label">Pemasukan</span>
                <span className="dashboard-preview__card-value">Rp 15.750.000</span>
              </div>
            </div>

            <div className="dashboard-preview__card dashboard-preview__card--expense">
              <div className="dashboard-preview__card-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 16V4m0 12l4-4m-4 4l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="dashboard-preview__card-content">
                <span className="dashboard-preview__card-label">Pengeluaran</span>
                <span className="dashboard-preview__card-value">Rp 8.420.000</span>
              </div>
            </div>

            <div className="dashboard-preview__card dashboard-preview__card--balance">
              <div className="dashboard-preview__card-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M3 8h14" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <div className="dashboard-preview__card-content">
                <span className="dashboard-preview__card-label">Saldo</span>
                <span className="dashboard-preview__card-value">Rp 7.330.000</span>
              </div>
            </div>
          </div>

          {/* Chart Area */}
          <div className="dashboard-preview__chart">
            <div className="dashboard-preview__chart-header">
              <span>Grafik Keuangan</span>
              <span className="dashboard-preview__chart-period">Januari 2024</span>
            </div>
            <div className="dashboard-preview__chart-bars">
              <div className="dashboard-preview__bar" style={{ '--height': '60%' } as React.CSSProperties}>
                <span>Sen</span>
              </div>
              <div className="dashboard-preview__bar" style={{ '--height': '80%' } as React.CSSProperties}>
                <span>Sel</span>
              </div>
              <div className="dashboard-preview__bar" style={{ '--height': '45%' } as React.CSSProperties}>
                <span>Rab</span>
              </div>
              <div className="dashboard-preview__bar" style={{ '--height': '90%' } as React.CSSProperties}>
                <span>Kam</span>
              </div>
              <div className="dashboard-preview__bar" style={{ '--height': '70%' } as React.CSSProperties}>
                <span>Jum</span>
              </div>
              <div className="dashboard-preview__bar" style={{ '--height': '55%' } as React.CSSProperties}>
                <span>Sab</span>
              </div>
              <div className="dashboard-preview__bar" style={{ '--height': '40%' } as React.CSSProperties}>
                <span>Min</span>
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="dashboard-preview__transactions">
            <div className="dashboard-preview__transactions-header">Transaksi Terakhir</div>
            <div className="dashboard-preview__transaction">
              <div className="dashboard-preview__transaction-icon dashboard-preview__transaction-icon--income">+</div>
              <div className="dashboard-preview__transaction-info">
                <span className="dashboard-preview__transaction-name">Pembayaran Klien</span>
                <span className="dashboard-preview__transaction-date">Hari ini</span>
              </div>
              <span className="dashboard-preview__transaction-amount dashboard-preview__transaction-amount--income">+Rp 2.500.000</span>
            </div>
            <div className="dashboard-preview__transaction">
              <div className="dashboard-preview__transaction-icon dashboard-preview__transaction-icon--expense">−</div>
              <div className="dashboard-preview__transaction-info">
                <span className="dashboard-preview__transaction-name">Biaya Operasional</span>
                <span className="dashboard-preview__transaction-date">Kemarin</span>
              </div>
              <span className="dashboard-preview__transaction-amount dashboard-preview__transaction-amount--expense">-Rp 850.000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="dashboard-preview__floating dashboard-preview__floating--1">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 12l2 2 4-4" stroke="var(--success-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="12" r="10" stroke="var(--success-500)" strokeWidth="2"/>
        </svg>
        <span>Laporan Siap</span>
      </div>
      <div className="dashboard-preview__floating dashboard-preview__floating--2">
        <span className="dashboard-preview__floating-value">+12%</span>
        <span className="dashboard-preview__floating-label">Bulan ini</span>
      </div>
    </div>
  );
};
