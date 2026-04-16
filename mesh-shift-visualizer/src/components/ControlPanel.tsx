import React, { useState } from 'react';

interface ControlPanelProps {
  onApply: (p: number, q: number, speed: number) => void;
  onReset: () => void;
  isAnimating: boolean;
  maxP: number;  // Keeping for interface compatibility but will prefix with underscore
}

const ControlPanel: React.FC<ControlPanelProps> = ({ onApply, onReset, isAnimating, maxP: _maxP }) => {
  const [p, setP] = useState<number>(16);
  const [q, setQ] = useState<number>(6);
  const [speed, setSpeed] = useState<number>(600);
  const [error, setError] = useState<string>('');
  
  const perfectSquares = [4, 9, 16, 25, 36, 49, 64];
  
  const validateAndApply = () => {
    if (!perfectSquares.includes(p)) {
      setError(`p must be a perfect square (4, 9, 16, 25, 36, 49, 64). Adjusting to 16`);
      setP(16);
      onApply(16, Math.min(q, 15), speed);
      return;
    }
    
    if (q < 1 || q >= p) {
      setError(`q must be between 1 and ${p - 1}`);
      return;
    }
    
    setError('');
    onApply(p, q, speed);
  };
  
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '15px',
        padding: '20px',
        width: '300px',
      }}
    >
      <h3 style={{ margin: '0 0 20px 0', color: '#00d4ff' }}>🎮 Controls</h3>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Grid Size (p = n×n)
        </label>
        <input
          type="number"
          value={p}
          onChange={(e) => setP(parseInt(e.target.value) || 4)}
          min={4}
          max={64}
          step={1}
          disabled={isAnimating}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '8px',
            border: 'none',
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
          }}
        />
        <small style={{ color: '#aaa' }}>Perfect squares only (4, 9, 16, 25, 36, 49, 64)</small>
      </div>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Shift Distance (q)
        </label>
        <input
          type="number"
          value={q}
          onChange={(e) => setQ(parseInt(e.target.value) || 1)}
          min={1}
          max={p - 1}
          disabled={isAnimating}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '8px',
            border: 'none',
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
          }}
        />
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Animation Speed (ms)
        </label>
        <input
          type="range"
          value={speed}
          onChange={(e) => setSpeed(parseInt(e.target.value))}
          min={200}
          max={1500}
          step={50}
          disabled={isAnimating}
          style={{ width: '100%' }}
        />
        <div style={{ textAlign: 'center' }}>{speed} ms</div>
      </div>
      
      {error && (
        <div style={{ color: '#ff6b6b', marginBottom: '10px', fontSize: '12px' }}>
          {error}
        </div>
      )}
      
      <button
        onClick={validateAndApply}
        disabled={isAnimating}
        style={{
          background: '#00d4ff',
          color: '#1a1a2e',
          border: 'none',
          padding: '12px',
          borderRadius: '8px',
          cursor: isAnimating ? 'not-allowed' : 'pointer',
          fontWeight: 'bold',
          width: '100%',
          marginBottom: '10px',
        }}
      >
        {isAnimating ? '⏳ Animating...' : '▶ Apply & Animate'}
      </button>
      
      <button
        onClick={onReset}
        disabled={isAnimating}
        style={{
          background: '#ff6b6b',
          color: 'white',
          border: 'none',
          padding: '12px',
          borderRadius: '8px',
          cursor: isAnimating ? 'not-allowed' : 'pointer',
          fontWeight: 'bold',
          width: '100%',
        }}
      >
        ⟳ Reset to Initial
      </button>
    </div>
  );
};

export default ControlPanel;