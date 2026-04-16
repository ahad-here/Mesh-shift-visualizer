import React, { useState, useCallback } from 'react';
import MeshGrid from './components/MeshGrid';
import ControlPanel from './components/ControlPanel';
import ComplexityPanel from './components/ComplexityPanel';
import {
  createInitialGrid,
  performRowShift,
  performColumnShift,
  calculateShiftParams,
  calculateComplexity,
  verifyShift,
} from './utils/shiftLogic';
import type { GridState, AnimationPhase, ComplexityMetrics } from './types';
import './App.css';

const App: React.FC = () => {
  const [gridState, setGridState] = useState<GridState>(createInitialGrid(16));
  const [initialState, setInitialState] = useState<GridState>(createInitialGrid(16));
  const [phase, setPhase] = useState<AnimationPhase>('initial');
  const [isAnimating, setIsAnimating] = useState(false);
  const [animatedCell, setAnimatedCell] = useState<{ row: number; col: number } | null>(null);
  const [arrowDirection, setArrowDirection] = useState<{ from: { row: number; col: number }; to: { row: number; col: number } } | null>(null);
  const [metrics, setMetrics] = useState<ComplexityMetrics>(calculateComplexity(16, 6));
  const [currentQ, setCurrentQ] = useState(6);
  
  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  
  const animateShift = useCallback(async (p: number, q: number, speed: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setPhase('initial');
    
    const n = Math.sqrt(p);
    const { rowShift, colShift } = calculateShiftParams(p, q);
    
    let currentGrid = createInitialGrid(p);
    setGridState(currentGrid);
    setInitialState(currentGrid);
    await sleep(500);
    
    // Phase 1: Row Shift Animation
    if (rowShift > 0) {
      setPhase('row-shift');
      
      for (let step = 1; step <= rowShift; step++) {
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n; c++) {
            setAnimatedCell({ row: r, col: c });
            const toCol = (c + 1) % n;
            setArrowDirection({
              from: { row: r, col: c },
              to: { row: r, col: toCol }
            });
            await sleep(speed / (rowShift * n * 2));
          }
        }
        
        currentGrid = performRowShift(currentGrid, 1);
        setGridState({ ...currentGrid });
        await sleep(100);
      }
    }
    
    setArrowDirection(null);
    setAnimatedCell(null);
    await sleep(300);
    
    // Phase 2: Column Shift Animation
    if (colShift > 0) {
      setPhase('col-shift');
      
      for (let step = 1; step <= colShift; step++) {
        for (let c = 0; c < n; c++) {
          for (let r = 0; r < n; r++) {
            setAnimatedCell({ row: r, col: c });
            const toRow = (r + 1) % n;
            setArrowDirection({
              from: { row: r, col: c },
              to: { row: toRow, col: c }
            });
            await sleep(speed / (colShift * n * 2));
          }
        }
        
        currentGrid = performColumnShift(currentGrid, 1);
        setGridState({ ...currentGrid });
        await sleep(100);
      }
    }
    
    setArrowDirection(null);
    setAnimatedCell(null);
    setPhase('final');
    
    const isValid = verifyShift(initialState, currentGrid, q);
    console.log(isValid ? '✓ Shift CORRECT' : '✗ Shift INCORRECT');
    
    setIsAnimating(false);
  }, [isAnimating, initialState]);
  
  const handleApply = useCallback((p: number, q: number, speed: number) => {
    if (isAnimating) return;
    setCurrentQ(q);
    setMetrics(calculateComplexity(p, q));
    animateShift(p, q, speed);
  }, [animateShift, isAnimating]);
  
  const handleReset = useCallback(() => {
    if (isAnimating) return;
    const newGrid = createInitialGrid(16);
    setGridState(newGrid);
    setInitialState(newGrid);
    setPhase('initial');
    setMetrics(calculateComplexity(16, 6));
    setCurrentQ(6);
    setAnimatedCell(null);
    setArrowDirection(null);
  }, [isAnimating]);
  
  return (
    <div className="app">
      <header className="header">
        <h1>🔄 Mesh Circular Shift Visualizer</h1>
        <p>2-Stage Row-Column Shift Algorithm | Parallel Computing Visualization</p>
      </header>
      
      <div className="main-content">
        <ControlPanel
          onApply={handleApply}
          onReset={handleReset}
          isAnimating={isAnimating}
          maxP={64}
        />
        
        <div className="visualization-area">
          <div className="phase-indicator">
            <span className={`phase-badge ${phase === 'initial' ? 'active' : ''}`}>📦 Initial</span>
            <span className={`phase-badge ${phase === 'row-shift' ? 'active' : ''}`}>➡ Row Shift</span>
            <span className={`phase-badge ${phase === 'col-shift' ? 'active' : ''}`}>⬇ Column Shift</span>
            <span className={`phase-badge ${phase === 'final' ? 'active' : ''}`}>✓ Final</span>
          </div>
          
          <div className="grid-container">
            <MeshGrid
              gridState={gridState}
              phase={phase}
              animatedCell={animatedCell}
              arrowDirection={arrowDirection}
            />
          </div>
        </div>
      </div>
      
      <ComplexityPanel
        metrics={metrics}
        p={gridState.p}
        q={currentQ}
      />
      
      <footer className="footer">
        <p>
          Mesh Circular Shift | p = {gridState.p} | q = {currentQ} | 
          Row Shift: {metrics.rowShiftAmount} | Column Shift: {metrics.colShiftAmount}
        </p>
      </footer>
    </div>
  );
};

export default App;