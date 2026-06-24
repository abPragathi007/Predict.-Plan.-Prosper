import React, { useState } from 'react';

const DigitalTwin: React.FC = () => {
  const [sip, setSip] = useState(5000);
  const [years, setYears] = useState(25);

  const calculateCorpus = (sipAmount: number, investYears: number): string => {
    const r = 0.12 / 12;
    const n = investYears * 12;
    const corpus = sipAmount * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    if (corpus >= 10000000) return `₹${(corpus / 10000000).toFixed(2)} Cr`;
    return `₹${(corpus / 100000).toFixed(1)} L`;
  };

  const scoreBar = (label: string, value: number, color: string) => (
    <div style={{ marginBottom: 14 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12,
          color: '#6b7280',
          marginBottom: 6,
        }}
      >
        <span>{label}</span>
        <span style={{ fontWeight: 600, color: '#1B3A6B' }}>
          {value}
          {label === 'Financial health' ? ' / 100' : '%'}
        </span>
      </div>
      <div
        style={{
          height: 8,
          background: '#e5e7eb',
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${value}%`,
            height: '100%',
            background: color,
            borderRadius: 4,
          }}
        />
      </div>
    </div>
  );

  return (
    <section style={{ marginBottom: 32 }}>
      <p
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: '#6b7280',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: 14,
        }}
      >
        Financial Digital Twin — Rahul
      </p>

      <div
        style={{
          background: '#fff',
          border: '1px solid #e5e7eb',
          borderRadius: 12,
          padding: 20,
        }}
      >
        {/* Metrics row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 10,
            marginBottom: 20,
          }}
        >
          {[
            { val: '₹45K', label: 'Monthly income' },
            { val: '72', label: 'Health score' },
            { val: 'Early career', label: 'Life stage' },
          ].map((m) => (
            <div
              key={m.label}
              style={{
                background: '#f9fafb',
                borderRadius: 8,
                padding: '12px 8px',
                textAlign: 'center',
              }}
            >
              <div
                style={{ fontSize: 18, fontWeight: 700, color: '#1B3A6B' }}
              >
                {m.val}
              </div>
              <div style={{ fontSize: 10, color: '#9ca3af', marginTop: 3 }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {scoreBar('Financial health', 72, '#1B3A6B')}
        {scoreBar('Savings rate', 28, '#C8962E')}

        {/* SIP simulator */}
        <div
          style={{
            borderTop: '1px solid #f3f4f6',
            paddingTop: 16,
            marginTop: 4,
          }}
        >
          <p
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: '#374151',
              marginBottom: 14,
            }}
          >
            Simulate SIP wealth growth
          </p>

          {[
            {
              label: 'Monthly SIP (₹)',
              id: 'sip',
              min: 1000,
              max: 20000,
              step: 500,
              value: sip,
              display: `₹${sip.toLocaleString('en-IN')}`,
              onChange: (v: number) => setSip(v),
            },
            {
              label: 'Investment years',
              id: 'years',
              min: 5,
              max: 30,
              step: 1,
              value: years,
              display: `${years} yrs`,
              onChange: (v: number) => setYears(v),
            },
          ].map((slider) => (
            <div
              key={slider.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  color: '#6b7280',
                  minWidth: 120,
                }}
              >
                {slider.label}
              </span>
              <input
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={slider.value}
                onChange={(e) => slider.onChange(Number(e.target.value))}
                style={{ flex: 1, accentColor: '#1B3A6B' }}
              />
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#1B3A6B',
                  minWidth: 70,
                  textAlign: 'right',
                }}
              >
                {slider.display}
              </span>
            </div>
          ))}

          <div
            style={{
              background: '#f0f4ff',
              border: '1px solid #c7d2fe',
              borderRadius: 10,
              padding: 16,
              textAlign: 'center',
              marginTop: 8,
            }}
          >
            <div
              style={{ fontSize: 26, fontWeight: 700, color: '#1B3A6B' }}
            >
              {calculateCorpus(sip, years)}
            </div>
            <div style={{ fontSize: 11, color: '#6b7280', marginTop: 4 }}>
              Projected corpus at 12% annual returns
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalTwin;
