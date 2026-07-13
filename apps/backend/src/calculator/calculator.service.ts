import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class CalculatorService {
  add(a: number, b: number): number {
    return this.ensureFinite(a + b);
  }

  subtract(a: number, b: number): number {
    return this.ensureFinite(a - b);
  }

  multiply(a: number, b: number): number {
    return this.ensureFinite(a * b);
  }

  divide(a: number, b: number): number {
    if (b === 0) {
      throw new BadRequestException('Division by zero');
    }
    return this.ensureFinite(a / b);
  }

  power(a: number, b: number): number {
    return this.ensureFinite(a ** b);
  }

  sqrt(a: number): number {
    if (a < 0) {
      throw new BadRequestException('Square root of negative number');
    }
    return this.ensureFinite(Math.sqrt(a));
  }

  percentage(a: number): number {
    return this.ensureFinite(a / 100);
  }

  private ensureFinite(result: number): number {
    if (!Number.isFinite(result)) {
      throw new BadRequestException('Result is not a finite number');
    }
    return result;
  }
}
