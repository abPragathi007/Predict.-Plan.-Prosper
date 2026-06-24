import React from 'react';
import { ImpactStat } from '../types';

interface ImpactStatsProps {
  stats: ImpactStat[];
}

const ImpactStats: React.FC<ImpactStatsProps> = ({ stats }) => {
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
        Projected Impact at Scale
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: 12,
        }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              background: '#1B3A6B',
              borderRadius: 12,
              padding: '18px 14px',
              textAlign: 'center',
            }}
          >
            <div
              style={{ fontSize: 22, fontWeight: 700, color: '#C8962E' }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontSize: 11,
                color: 'rgba(255,255,255,0.6)',
                marginTop: 6,
                lineHeight: 1.4,
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImpactStats;
