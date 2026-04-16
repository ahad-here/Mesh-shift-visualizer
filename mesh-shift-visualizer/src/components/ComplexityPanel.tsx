import React from 'react';
import type { ComplexityMetrics } from '../types';

interface ComplexityPanelProps {
  metrics: ComplexityMetrics;
  p: number;
  q: number;
}

const ComplexityPanel: React.FC<ComplexityPanelProps> = ({ metrics, p, q }) => {
  const { meshSteps, ringSteps, rowShiftAmount, colShiftAmount, efficiency } = metrics;
  const maxSteps = Math.max(meshSteps, ringSteps, 1);
  const meshPercent = (meshSteps / maxSteps) * 100;
  const ringPercent = (ringSteps / maxSteps) * 100;
  
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '15px',
        padding: '20px',
        marginTop: '20px',
      }}
    >
      <h3 style={{ margin: '0 0 15px 0', color: '#00d4ff' }}>📊 Complexity Analysis</h3>
      
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '15px',
          marginBottom: '20px',
        }}
      >
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#aaa' }}>Row Shift</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#ff6b6b' }}>{rowShiftAmount}</div>
          <small>q mod √p</small>
        </div>
        
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#aaa' }}>Column Shift</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#ffa502' }}>{colShiftAmount}</div>
          <small>⌊q/√p⌋</small>
        </div>
        
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#aaa' }}>Mesh Steps</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#51cf66' }}>{meshSteps}</div>
          <small>(q mod √p) + ⌊q/√p⌋</small>
        </div>
        
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#aaa' }}>Ring Steps</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#ff6b6b' }}>{ringSteps}</div>
          <small>min(q, p−q)</small>
        </div>
      </div>
      
      <div style={{ background: '#0f0f1a', borderRadius: '10px', padding: '15px' }}>
        <h4 style={{ margin: '0 0 10px 0' }}>📈 Mesh vs Ring Comparison</h4>
        
        <div style={{ marginBottom: '10px' }}>
          <div
            style={{
              background: '#51cf66',
              height: '30px',
              width: `${meshPercent}%`,
              borderRadius: '5px',
              display: 'flex',
              alignItems: 'center',
              paddingLeft: '10px',
              color: '#1a1a2e',
              fontWeight: 'bold',
            }}
          >
            Mesh: {meshSteps} steps
          </div>
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <div
            style={{
              background: '#ff6b6b',
              height: '30px',
              width: `${ringPercent}%`,
              borderRadius: '5px',
              display: 'flex',
              alignItems: 'center',
              paddingLeft: '10px',
              color: 'white',
              fontWeight: 'bold',
            }}
          >
            Ring: {ringSteps} steps
          </div>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '15px' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: efficiency > 0 ? '#51cf66' : '#ff6b6b' }}>
            {efficiency > 0 ? `⚡ ${efficiency}% faster` : efficiency < 0 ? `🐌 ${Math.abs(efficiency)}% slower` : 'Equal'}
          </div>
          <small>Mesh is more efficient when meshSteps &lt; ringSteps</small>
        </div>
        
        <div style={{ marginTop: '15px', padding: '10px', background: 'rgba(0,212,255,0.1)', borderRadius: '8px' }}>
          <strong>Formula Example:</strong><br />
          For p={p}, q={q}:<br />
          √p = {Math.sqrt(p)}<br />
          Row shift = {q} mod {Math.sqrt(p)} = {rowShiftAmount}<br />
          Column shift = ⌊{q} / {Math.sqrt(p)}⌋ = {colShiftAmount}<br />
          Mesh steps = {rowShiftAmount} + {colShiftAmount} = {meshSteps}<br />
          Ring steps = min({q}, {p - q}) = {ringSteps}
        </div>
      </div>
    </div>
  );
};

export default ComplexityPanel;