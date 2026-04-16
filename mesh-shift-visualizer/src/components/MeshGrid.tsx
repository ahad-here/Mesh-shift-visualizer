import React from 'react';
import type { GridState, AnimationPhase } from '../types';

interface MeshGridProps {
  gridState: GridState;
  phase: AnimationPhase;
  animatedCell?: { row: number; col: number } | null;
  arrowDirection?: { from: { row: number; col: number }; to: { row: number; col: number } } | null;
}

const MeshGrid: React.FC<MeshGridProps> = ({ gridState, phase, animatedCell, arrowDirection }) => {
  const { cells, cols } = gridState;  // Removed 'rows' since it's not used
  
  const getPhaseColor = () => {
    switch (phase) {
      case 'initial': return '#2d2d44';
      case 'row-shift': return '#ff6b6b';
      case 'col-shift': return '#ffa502';
      case 'final': return '#51cf66';
      default: return '#2d2d44';
    }
  };
  
  const getArrow = (fromRow: number, fromCol: number, toRow: number, toCol: number): string => {
    if (fromRow === toRow && fromCol < toCol) return '→';
    if (fromRow === toRow && fromCol > toCol) return '←';
    if (fromCol === toCol && fromRow < toRow) return '↓';
    if (fromCol === toCol && fromRow > toRow) return '↑';
    return '•';
  };
  
  const cellSize = Math.min(80, window.innerWidth / (cols + 2));
  
  return (
    <div
      style={{
        display: 'inline-grid',
        gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
        gap: '10px',
        background: 'rgba(0,0,0,0.3)',
        padding: '20px',
        borderRadius: '15px',
      }}
    >
      {cells.map((row, r) =>
        row.map((cell, c) => (
          <div
            key={`${r}-${c}`}
            style={{
              background: `linear-gradient(135deg, ${getPhaseColor()}, #1a1a2e)`,
              border: animatedCell?.row === r && animatedCell?.col === c ? '3px solid #ffd700' : '2px solid #00d4ff',
              borderRadius: '8px',
              padding: '12px',
              textAlign: 'center',
              minWidth: '60px',
              transition: 'all 0.3s ease',
              transform: animatedCell?.row === r && animatedCell?.col === c ? 'scale(1.05)' : 'scale(1)',
              position: 'relative',
            }}
          >
            <div style={{ fontSize: '10px', color: '#888' }}>
              ({r},{c})
            </div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#00d4ff' }}>
              {cell.value}
            </div>
            {arrowDirection && arrowDirection.from.row === r && arrowDirection.from.col === c && (
              <div
                style={{
                  position: 'absolute',
                  fontSize: '24px',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  color: '#ffd700',
                  textShadow: '0 0 5px rgba(0,0,0,0.5)',
                }}
              >
                {getArrow(
                  arrowDirection.from.row,
                  arrowDirection.from.col,
                  arrowDirection.to.row,
                  arrowDirection.to.col
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default MeshGrid;