import React from 'react';

const Hero: React.FC = () => {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #1B3A6B 0%, #2a5298 100%)',
        padding: '40px 24px',
        textAlign: 'center',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          background: '#C8962E',
          color: '#fff',
          fontSize: 11,
          padding: '4px 14px',
          borderRadius: 20,
          marginBottom: 16,
          fontWeight: 600,
          letterSpacing: 0.5,
        }}
      >
        SBI HACKATHON 2026 — DIGITAL ENGAGEMENT
      </span>

      <h1
        style={{
          color: '#fff',
          fontSize: 32,
          fontWeight: 700,
          marginBottom: 10,
          lineHeight: 1.2,
        }}
      >
        Your Financial Co-Pilot
      </h1>

      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, marginBottom: 6 }}>
        AI that predicts what you need — before you ask
      </p>

      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 24 }}>
        Proactive · Personalised · Predictive Banking
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            background: '#4ade80',
            borderRadius: '50%',
            display: 'inline-block',
            animation: 'pulse 1.5s infinite',
          }}
        />
        <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
          5 AI agents active · monitoring Rahul's financial journey
        </span>
      </div>
    </div>
  );
};

export default Hero;
