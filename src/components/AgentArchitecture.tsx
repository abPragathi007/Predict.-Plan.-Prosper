import React from 'react';
import { Agent } from '../types';

interface AgentsProps {
  agents: Agent[];
}

const AgentArchitecture: React.FC<AgentsProps> = ({ agents }) => {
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
        Agentic AI Architecture
      </p>

      {/* Central brain */}
      <div
        style={{
          background: '#1B3A6B',
          borderRadius: 10,
          padding: '12px 16px',
          textAlign: 'center',
          marginBottom: 12,
        }}
      >
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
          🧠{' '}
        </span>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>
          SBI Life Navigator — Orchestrator
        </span>
        <span
          style={{
            display: 'block',
            fontSize: 11,
            color: 'rgba(255,255,255,0.5)',
            marginTop: 3,
          }}
        >
          LangGraph · OpenAI GPT-4o · XGBoost · ChromaDB
        </span>
      </div>

      {/* Arrow down */}
      <div style={{ textAlign: 'center', fontSize: 18, color: '#9ca3af', marginBottom: 12 }}>
        ↓
      </div>

      {/* Agent cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
          gap: 10,
        }}
      >
        {agents.map((agent) => (
          <div
            key={agent.name}
            style={{
              background: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              padding: '14px 10px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: agent.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 10px',
                fontSize: 18,
              }}
            >
              {agent.icon}
            </div>
            <div
              style={{ fontSize: 12, fontWeight: 600, color: '#111827' }}
            >
              {agent.name}
            </div>
            <div
              style={{ fontSize: 10, color: '#9ca3af', marginTop: 3, lineHeight: 1.4 }}
            >
              {agent.description}
            </div>
          </div>
        ))}
      </div>

      {/* Tech stack */}
      <div
        style={{
          marginTop: 14,
          background: '#f9fafb',
          border: '1px solid #e5e7eb',
          borderRadius: 10,
          padding: 14,
        }}
      >
        <p style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', marginBottom: 10 }}>
          Tech Stack
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {[
            'Next.js', 'FastAPI', 'PostgreSQL', 'LangGraph',
            'OpenAI GPT-4o', 'XGBoost', 'LightGBM', 'ChromaDB', 'Llama 3',
          ].map((tech) => (
            <span
              key={tech}
              style={{
                background: '#1B3A6B',
                color: '#fff',
                fontSize: 11,
                padding: '3px 10px',
                borderRadius: 20,
                fontWeight: 500,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgentArchitecture;
