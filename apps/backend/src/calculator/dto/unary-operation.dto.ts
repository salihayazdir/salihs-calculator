import { IsNumber, Max, Min } from 'class-validator';

/** Shared body for unary calculator ops: sqrt, percentage. */
export class UnaryOperationDto {
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(-Number.MAX_VALUE)
  @Max(Number.MAX_VALUE)
  a!: number;
}
