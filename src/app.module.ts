import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';
import { CarsController } from './cars/cars.controller';
import { CarsService } from './cars/cars.service';
import { BrandsModule } from './brands/brands.module';


@Module({
  imports: [CarsModule, BrandsModule],
  controllers: [CarsController],
  providers: [CarsService],
  exports: [],
})
export class AppModule {}
