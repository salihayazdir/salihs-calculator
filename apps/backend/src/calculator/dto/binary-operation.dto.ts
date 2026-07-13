import { IsNumber, Max, Min } from 'class-validator';

/** Shared body for binary calculator ops: add, subtract, multiply, divide. */
export class BinaryOperationDto {
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(-Number.MAX_VALUE)
  @Max(Number.MAX_VALUE)
  a!: number;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(-Number.MAX_VALUE)
  @Max(Number.MAX_VALUE)
  b!: number;
}
