import { NotFoundException } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { v4 as uuid } from 'uuid';
import { Brand } from './entities/brand.entity';
@Injectable()
export class BrandsService {

  private brands = [
    { id: uuid(), name: 'Toyota', createdAt: Date.now() },
    { id: uuid(), name: 'Honda', createdAt: Date.now() },
    { id: uuid(), name: 'Ford', createdAt: Date.now() },
  ];

  create(createBrandDto: CreateBrandDto) {
    
    const { name } = createBrandDto;
    const brand : Brand = {
      id: uuid(),
      name: name.toLocaleLowerCase(),
      createdAt: Date.now()
    };
    this.brands.push(brand);
    return brand;
  }

  findAll() {
    return `This action returns all brands`;
  }

  findOne(id: string) {
    const brand = this.brands.find(brand => brand.id === id)
    if(!brand){ throw new NotFoundException(`Brand with id ${id} not found`); }
    return brand;
  }

  update(id: string, updateBrandDto: UpdateBrandDto) {
    let brandDB = this.findOne(id);

    this.brands = this.brands.map(brand => {
      if(brand.id === id){
        brandDB = {...brandDB,...updateBrandDto};
        return brandDB;
      }
      return brand;
    })
  }

  remove(id: string) {
    const brand = this.findOne(id);
    this.brands = this.brands.filter(brand => brand.id !== id);
  }
}
