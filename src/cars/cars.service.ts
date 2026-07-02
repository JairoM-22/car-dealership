import { Injectable,NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { CreateCarDto } from './dto/create-car.dto';
import { Car } from './interfaces/car.interface';
@Injectable()
export class CarsService {
private cars = [
        { id: uuid(), brand: 'Toyota', model: 'Camry', year: 2020 },
        { id: uuid(), brand: 'Honda', model: 'Civic', year: 2019 },
        { id: uuid(), brand: 'Ford', model: 'Mustang', year: 2021 },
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

    create(createCarDto:CreateCarDto){
        const car: Car = {
            id: uuid(),
            ...createCarDto
        };
        this.cars.push(car);
        return car;
    }
}
