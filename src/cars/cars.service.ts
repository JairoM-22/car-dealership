import { BadRequestException, Injectable,NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { CreateCarDto,UpdateCarDto } from './dto';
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

    update(id: string, updateCarDto: UpdateCarDto) {

        let carDB = this.findOneByid(id);  

        if(updateCarDto.id && updateCarDto.id !== id) {
            throw new BadRequestException('Car with id ${updateCarDto.id} not found'); 
        }
        
        this.cars = this.cars.map(car => {

            if(car.id === id){
                carDB = {...carDB,...updateCarDto,id};
                return carDB;
            }
            return car;
        })
    return carDB;

 }

 delete(id: string) {
    const car = this.findOneByid(id);
    this.cars = this.cars.filter(car => car.id !== id);
    return car;
 }

 fillCarsWithSeedData(cars : Car[]) {
    this.cars = cars;
 }
 }

