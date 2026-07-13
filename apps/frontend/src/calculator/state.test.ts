import { describe, expect, it } from 'vitest'

import {
  appendDecimal,
  appendDigit,
  applyChainResult,
  applyResult,
  clear,
  getExpression,
  hasPendingBinary,
  initialState,
  parseOperand,
  setBinaryOp,
} from './state'

describe('calculator state', () => {
  it('appends digits and replaces the initial zero', () => {
    let state = appendDigit(initialState, '2')
    state = appendDigit(state, '3')

    expect(state.current).toBe('23')
  })

  it('sets a binary operator and starts a new operand', () => {
    const state = setBinaryOp(appendDigit(initialState, '5'), 'add')

    expect(state.left).toBe('5')
    expect(state.op).toBe('add')
    expect(state.current).toBe('0')
    expect(state.waitingForOperand).toBe(true)
    expect(getExpression(state)).toBe('5 +')
    expect(hasPendingBinary(state)).toBe(false)
  })

  it('swaps the operator while waiting for the right operand', () => {
    let state = setBinaryOp(appendDigit(initialState, '2'), 'add')
    state = setBinaryOp(state, 'subtract')

    expect(state.left).toBe('2')
    expect(state.op).toBe('subtract')
    expect(state.waitingForOperand).toBe(true)
    expect(hasPendingBinary(state)).toBe(false)
  })

  it('marks a pending binary once the right operand is entered', () => {
    let state = setBinaryOp(appendDigit(initialState, '2'), 'add')
    state = appendDigit(state, '3')

    expect(state.current).toBe('3')
    expect(state.waitingForOperand).toBe(false)
    expect(hasPendingBinary(state)).toBe(true)
  })

  it('applies a chain result and waits for the next operand', () => {
    const state = applyChainResult(5, 'add')

    expect(state.left).toBe('5')
    expect(state.op).toBe('add')
    expect(state.current).toBe('0')
    expect(state.waitingForOperand).toBe(true)
    expect(getExpression(state)).toBe('5 +')
  })

  it('applies an equals result and clears the pending expression', () => {
    const pending = setBinaryOp(appendDigit(initialState, '2'), 'add')
    const state = applyResult(pending, 5)

    expect(state.current).toBe('5')
    expect(state.left).toBeNull()
    expect(state.op).toBeNull()
    expect(state.waitingForOperand).toBe(true)
    expect(getExpression(state)).toBe('')
  })

  it('formats long equals results with toPrecision and strips trailing zeros', () => {
    // String(0.1 + 0.2) is longer than 12 chars, so formatResult uses toPrecision(10).
    const state = applyResult(initialState, 0.1 + 0.2)

    expect(String(0.1 + 0.2).length).toBeGreaterThan(12)
    expect(state.current).toBe('0.3')
  })

  it('formats long chain results the same way', () => {
    const state = applyChainResult(1 / 3, 'multiply')

    expect(String(1 / 3).length).toBeGreaterThan(12)
    expect(state.left).toBe((1 / 3).toPrecision(10).replace(/\.?0+$/, ''))
    expect(state.op).toBe('multiply')
    expect(state.waitingForOperand).toBe(true)
  })

  it('formats large integers via toPrecision without stripping digits to "1"', () => {
    // String(1e12) is "1000000000000" (13 chars). Naively applying /\.?0+$/
    // to that would yield "1"; toPrecision(10) yields scientific notation instead.
    expect(String(1e12)).toBe('1000000000000')
    expect(String(1e12).length).toBeGreaterThan(12)

    const state = applyResult(initialState, 1e12)

    expect(state.current).toBe('1.000000000e+12')
    expect(state.current).not.toBe('1')
  })

  it('passes through short scientific String() forms unchanged', () => {
    // 1e+21 is already ≤12 chars, so formatResult skips toPrecision entirely.
    expect(String(1e21)).toBe('1e+21')
    expect(String(1e21).length).toBeLessThanOrEqual(12)

    const state = applyResult(initialState, 1e21)

    expect(state.current).toBe('1e+21')
  })

  it('parses finite operands and rejects non-finite values', () => {
    expect(parseOperand('23')).toBe(23)
    expect(parseOperand('0.5')).toBe(0.5)
    expect(parseOperand('abc')).toBeNull()
    expect(parseOperand('Infinity')).toBeNull()
    expect(parseOperand('NaN')).toBeNull()
  })

  it('appends a decimal and clears the calculator', () => {
    const withDecimal = appendDecimal(appendDigit(initialState, '1'))
    const cleared = clear()

    expect(withDecimal.current).toBe('1.')
    expect(cleared).toEqual(initialState)
  })
})
