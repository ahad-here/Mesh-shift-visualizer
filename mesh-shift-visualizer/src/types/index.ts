export interface GridCell {
  id: number;
  value: number;
  row: number;
  col: number;
}

export interface GridState {
  cells: GridCell[][];
  rows: number;
  cols: number;
  p: number;
}

export interface ShiftParams {
  p: number;
  q: number;
  rowShift: number;
  colShift: number;
}

export interface ComplexityMetrics {
  meshSteps: number;
  ringSteps: number;
  rowShiftAmount: number;
  colShiftAmount: number;
  efficiency: number;
}

export type AnimationPhase = 'initial' | 'row-shift' | 'col-shift' | 'final';