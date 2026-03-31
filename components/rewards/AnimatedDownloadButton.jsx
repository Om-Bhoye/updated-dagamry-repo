"use client";
import React, { useState } from 'react';

const AnimatedDownloadButton = () => {
  // Neomorphic design constants
  const nm = {
    bg: '#ffffff',
    shadow: '0px 4px 20px rgba(0, 0, 0, 0.06), 0px 2px 8px rgba(0, 0, 0, 0.04)',
    shadowHover: '0px 8px 30px rgba(0, 0, 0, 0.08), 0px 4px 12px rgba(0, 0, 0, 0.05)'
  };

  return (
    <a
      href="/api/download/rewards-pdf"
      download="DAG-Army-Reward-System.pdf"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        padding: '14px 28px',
        borderRadius: '14px',
        background: nm.bg,
        boxShadow: nm.shadow,
        fontSize: '15px',
        fontWeight: '700',
        color: '#0f172a',
        textDecoration: 'none',
        transition: 'box-shadow 0.2s, transform 0.2s',
        border: '1px solid rgba(0, 0, 0, 0.04)',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = nm.shadowHover;
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = nm.shadow;
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{
        width: '36px',
        height: '36px',
        borderRadius: '10px',
        background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path d="M12 19V5m0 14-4-4m4 4 4-4" />
          <line x1="5" y1="22" x2="19" y2="22" />
        </svg>
      </div>
      Download Full Guide (PDF)
    </a>
  );
};

export default AnimatedDownloadButton;
