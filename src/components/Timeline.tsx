import React from 'react';
import { MonthEvent } from '../types';
import TransactionFeed from './TransactionFeed';
import AIRecommendation from './AIRecommendation';

interface TimelineProps {
  months: MonthEvent[];
  current: number;
  onNext: () => void;
  onPrev: () => void;
}

const Timeline: React.FC<TimelineProps> = ({ months, current, onNext, onPrev }) => {
  const month = months[current];
  const progress = Math.round(((current + 1) / months.length) * 100);

  const btnStyle = (primary: boolean): React.CSSProperties => ({
    background: primary ? '#1B3A6B' : '#fff',
    color: primary ? '#fff' : '#374151',
    border: '1px solid',
    borderColor: primary ? '#1B3A6B' : '#d1d5db',
    fontSize: 13,
    padding: '9px 20px',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 500,
    opacity: primary ? (current < months.length - 1 ? 1 : 0.4) : current > 0 ? 1 : 0.4,
  });

  return (
    <section style={{ marginBottom: 32 }}>
      {/* Month indicator */}
      <div
        style={{
          textAlign: 'center',
          fontSize: 14,
          color: '#6b7280',
          marginBottom: 10,
        }}
      >
        {month.label} —{' '}
        <strong style={{ color: '#1B3A6B' }}>{month.name}</strong>
      </div>

      {/* Progress bar */}
      <div
        style={{
          height: 5,
          background: '#e5e7eb',
          borderRadius: 3,
          marginBottom: 20,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: '#C8962E',
            borderRadius: 3,
            transition: 'width 0.4s ease',
          }}
        />
      </div>

      {/* Demo grid */}
      <div
        style={{
          display: 'flex',
          gap: 14,
          marginBottom: 16,
          flexWrap: 'wrap',
        }}
      >
        <TransactionFeed transactions={month.transactions} />
        <AIRecommendation
          tag={month.aiTag}
          message={month.aiMessage}
          action={month.aiAction}
          agentTriggered={month.agentTriggered}
        />
      </div>

      {/* Nav buttons */}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
        <button style={btnStyle(false)} onClick={onPrev} disabled={current === 0}>
          ← Previous
        </button>
        <button
          style={btnStyle(true)}
          onClick={onNext}
          disabled={current === months.length - 1}
        >
          Next event →
        </button>
      </div>
    </section>
  );
};

export default Timeline;
