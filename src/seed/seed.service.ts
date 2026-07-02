import { Injectable } from '@nestjs/common';
import { } from './data/car.seed';
import { } from './data/brands.seed';


@Injectable()
export class SeedService {
 populateDB() {
  
    return 'This action populates the database';
  }
}
