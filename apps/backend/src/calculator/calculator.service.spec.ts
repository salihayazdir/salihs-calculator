import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { CalculatorService } from './calculator.service';

describe('CalculatorService', () => {
  let service: CalculatorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CalculatorService],
    }).compile();

    service = module.get(CalculatorService);
  });

  it('adds two numbers', () => {
    expect(service.add(2, 3)).toBe(5);
  });

  it('subtracts two numbers', () => {
    expect(service.subtract(5, 3)).toBe(2);
  });

  it('multiplies two numbers', () => {
    expect(service.multiply(4, 3)).toBe(12);
  });

  it('divides two numbers', () => {
    expect(service.divide(10, 2)).toBe(5);
  });

  it('raises a number to a power', () => {
    expect(service.power(2, 3)).toBe(8);
  });

  it('computes square root', () => {
    expect(service.sqrt(9)).toBe(3);
  });

  it('computes percentage as n / 100', () => {
    expect(service.percentage(50)).toBe(0.5);
  });

  it('rejects division by zero', () => {
    expect(() => service.divide(1, 0)).toThrow(BadRequestException);
    expect(() => service.divide(1, 0)).toThrow('Division by zero');
  });

  it('rejects square root of a negative number', () => {
    expect(() => service.sqrt(-1)).toThrow(BadRequestException);
    expect(() => service.sqrt(-1)).toThrow('Square root of negative number');
  });

  it('rejects non-finite results', () => {
    expect(() => service.multiply(Number.MAX_VALUE, 2)).toThrow(
      BadRequestException,
    );
    expect(() => service.multiply(Number.MAX_VALUE, 2)).toThrow(
      'Result is not a finite number',
    );
  });
});
