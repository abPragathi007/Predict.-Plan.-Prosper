import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import DigitalTwin from './components/DigitalTwin';
import AgentArchitecture from './components/AgentArchitecture';
import ImpactStats from './components/ImpactStats';
import { journeyMonths, agents, impactStats } from './data/journeyData';
import './App.css';

function App() {
  const [currentMonth, setCurrentMonth] = useState(0);

  return (
    <div className="app">
      <Navbar />
      <Hero />

      <main
        style={{
          maxWidth: 900,
          margin: '0 auto',
          padding: '28px 20px',
        }}
      >
        <Timeline
          months={journeyMonths}
          current={currentMonth}
          onNext={() => setCurrentMonth((c) => Math.min(c + 1, journeyMonths.length - 1))}
          onPrev={() => setCurrentMonth((c) => Math.max(c - 1, 0))}
        />

        <DigitalTwin />

        <AgentArchitecture agents={agents} />

        <ImpactStats stats={impactStats} />

        <footer
          style={{
            textAlign: 'center',
            fontSize: 12,
            color: '#9ca3af',
            paddingTop: 16,
            borderTop: '1px solid #e5e7eb',
          }}
        >
          SBI Life Navigator AI · Built for SBI Hackathon @ GFF 2026 · Digital Engagement Theme
        </footer>
      </main>
    </div>
  );
}

export default App;
