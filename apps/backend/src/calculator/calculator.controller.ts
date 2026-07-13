import { Body, Controller, Post } from '@nestjs/common';
import { CalculatorService } from './calculator.service';
import { BinaryOperationDto } from './dto/binary-operation.dto';
import { UnaryOperationDto } from './dto/unary-operation.dto';

@Controller()
export class CalculatorController {
  constructor(private readonly calculatorService: CalculatorService) {}

  @Post('add')
  add(@Body() dto: BinaryOperationDto): { result: number } {
    return { result: this.calculatorService.add(dto.a, dto.b) };
  }

  @Post('subtract')
  subtract(@Body() dto: BinaryOperationDto): { result: number } {
    return { result: this.calculatorService.subtract(dto.a, dto.b) };
  }

  @Post('multiply')
  multiply(@Body() dto: BinaryOperationDto): { result: number } {
    return { result: this.calculatorService.multiply(dto.a, dto.b) };
  }

  @Post('divide')
  divide(@Body() dto: BinaryOperationDto): { result: number } {
    return { result: this.calculatorService.divide(dto.a, dto.b) };
  }

  @Post('power')
  power(@Body() dto: BinaryOperationDto): { result: number } {
    return { result: this.calculatorService.power(dto.a, dto.b) };
  }

  @Post('sqrt')
  sqrt(@Body() dto: UnaryOperationDto): { result: number } {
    return { result: this.calculatorService.sqrt(dto.a) };
  }

  @Post('percentage')
  percentage(@Body() dto: UnaryOperationDto): { result: number } {
    return { result: this.calculatorService.percentage(dto.a) };
  }
}
