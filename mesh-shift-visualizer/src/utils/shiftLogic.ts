import type { GridCell, GridState, ShiftParams } from '../types';

export const calculateShiftParams = (p: number, q: number): ShiftParams => {
  const n = Math.sqrt(p);
  const rowShift = q % n;
  const colShift = Math.floor(q / n);
  
  return {
    p,
    q: q % p,
    rowShift,
    colShift
  };
};

export const calculateComplexity = (p: number, q: number) => {
  const n = Math.sqrt(p);
  const rowShift = q % n;
  const colShift = Math.floor(q / n);
  const meshSteps = rowShift + colShift;
  const ringSteps = Math.min(q, p - q);
  const efficiency = ((ringSteps - meshSteps) / ringSteps * 100).toFixed(1);
  
  return {
    meshSteps,
    ringSteps,
    rowShiftAmount: rowShift,
    colShiftAmount: colShift,
    efficiency: parseFloat(efficiency)
  };
};

export const createInitialGrid = (p: number): GridState => {
  const n = Math.sqrt(p);
  const cells: GridCell[][] = [];
  
  for (let i = 0; i < n; i++) {
    cells[i] = [];
    for (let j = 0; j < n; j++) {
      const id = i * n + j;
      cells[i][j] = {
        id,
        value: id,
        row: i,
        col: j
      };
    }
  }
  
  return { cells, rows: n, cols: n, p };
};

export const performRowShift = (grid: GridState, shiftAmount: number): GridState => {
  if (shiftAmount === 0) return grid;
  
  const { rows, cols } = grid;
  const newCells: GridCell[][] = Array(rows).fill(null).map(() => Array(cols).fill(null));
  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const newCol = (c + shiftAmount) % cols;
      newCells[r][newCol] = {
        ...grid.cells[r][c],
        row: r,
        col: newCol
      };
    }
  }
  
  return { ...grid, cells: newCells };
};

export const performColumnShift = (grid: GridState, shiftAmount: number): GridState => {
  if (shiftAmount === 0) return grid;
  
  const { rows, cols } = grid;
  const newCells: GridCell[][] = Array(rows).fill(null).map(() => Array(cols).fill(null));
  
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const newRow = (r + shiftAmount) % rows;
      newCells[newRow][c] = {
        ...grid.cells[r][c],
        row: newRow,
        col: c
      };
    }
  }
  
  return { ...grid, cells: newCells };
};

export const verifyShift = (initialGrid: GridState, finalGrid: GridState, q: number): boolean => {
  const p = initialGrid.p;
  const initialFlat: number[] = [];
  const finalFlat: number[] = [];
  
  for (let i = 0; i < initialGrid.rows; i++) {
    for (let j = 0; j < initialGrid.cols; j++) {
      initialFlat.push(initialGrid.cells[i][j].value);
      finalFlat.push(finalGrid.cells[i][j].value);
    }
  }
  
  for (let i = 0; i < p; i++) {
    const expectedPos = (i + q) % p;
    if (finalFlat[expectedPos] !== initialFlat[i]) {
      return false;
    }
  }
  
  return true;
};