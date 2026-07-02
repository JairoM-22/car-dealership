import { Injectable,NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';

@Injectable()
export class CarsService {
private cars = [
        { id: uuid(), make: 'Toyota', model: 'Camry', year: 2020 },
        { id: uuid(), make: 'Honda', model: 'Civic', year: 2019 },
        { id: uuid(), make: 'Ford', model: 'Mustang', year: 2021 },
    ];
    
    findAll() {
        return this.cars;
    }

    findOneByid(id: string) {
        const car = this.cars.find(car => car.id === id);

        if(!car){
            throw new NotFoundException('Car with id ${id} not found'); 
        }

        return car
    }
}
