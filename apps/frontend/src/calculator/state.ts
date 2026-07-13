import {
  type BinaryOp,
  type CalculatorState,
  OP_LABELS,
} from './types'

export const initialState: CalculatorState = {
  current: '0',
  left: null,
  op: null,
  waitingForOperand: false,
}

export function appendDigit(
  state: CalculatorState,
  digit: string,
): CalculatorState {
  if (state.waitingForOperand) {
    return {
      ...state,
      current: digit,
      waitingForOperand: false,
    }
  }

  const nextCurrent =
    state.current === '0' ? digit : `${state.current}${digit}`

  return { ...state, current: nextCurrent }
}

export function appendDecimal(state: CalculatorState): CalculatorState {
  if (state.waitingForOperand) {
    return {
      ...state,
      current: '0.',
      waitingForOperand: false,
    }
  }

  if (state.current.includes('.')) {
    return state
  }

  return {
    ...state,
    current: state.current === '0' ? '0.' : `${state.current}.`,
  }
}

export function clear(): CalculatorState {
  return initialState
}

export function setBinaryOp(
  state: CalculatorState,
  op: BinaryOp,
): CalculatorState {
  // First operator: park current as left and wait for the right operand.
  if (state.left === null) {
    return {
      current: '0',
      left: state.current,
      op,
      waitingForOperand: true,
    }
  }

  // Already waiting for a right operand: only change the operator (e.g. 2 + → 2 −).
  // When a right operand was already entered, the UI evaluates via the API first
  // (see hasPendingBinary / applyChainResult) instead of calling this path.
  return {
    ...state,
    op,
  }
}

/** After evaluating a pending pair when chaining operators (e.g. 2 + 3 +). */
export function applyChainResult(
  result: number,
  nextOp: BinaryOp,
): CalculatorState {
  return {
    current: '0',
    left: formatResult(result),
    op: nextOp,
    waitingForOperand: true,
  }
}

export function applyResult(
  _state: CalculatorState,
  result: number,
): CalculatorState {
  return {
    current: formatResult(result),
    left: null,
    op: null,
    waitingForOperand: true,
  }
}

export function getExpression(state: CalculatorState): string {
  if (state.left !== null && state.op !== null) {
    return `${state.left} ${OP_LABELS[state.op]}`
  }

  return ''
}

export function parseOperand(value: string): number | null {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

/** True when pressing another binary op should evaluate the pending pair first. */
export function hasPendingBinary(state: CalculatorState): boolean {
  return (
    state.left !== null &&
    state.op !== null &&
    !state.waitingForOperand
  )
}

function formatResult(result: number): string {
  const text = String(result)
  if (text.length <= 12) {
    return text
  }

  return result.toPrecision(10).replace(/\.?0+$/, '')
}
