import { Module } from '@nestjs/common';
import { CalculatorModule } from './calculator/calculator.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [CalculatorModule, HealthModule],
})
export class AppModule {}
