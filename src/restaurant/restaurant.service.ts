import { BadRequestException, Injectable, NotFoundException, Res } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Restaurant } from './schemas/restaurant.schema';
import mongoose from 'mongoose';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';

@Injectable()
export class RestaurantService {
  constructor(
    @InjectModel(Restaurant.name)
    private restaurantModel: mongoose.Model<Restaurant>,
  ) {}

  async findAll(query): Promise<Restaurant[]> {
    const resPerPage = 1; 
    const currentPage = Number(query.page) || 1;
    const skip = resPerPage * (currentPage - 1);


    const keyword = query.keyword
      ? {
          name: {
            $regex: query.keyword,
            $options: 'i',
          },
        }
      : {};

    const restaurants = await this.restaurantModel
        .find({ ...keyword })
        .limit(resPerPage)
        .skip(skip);
    return restaurants;
  }

  async findById(id: string): Promise<Restaurant> {
    const isValidId = mongoose.isValidObjectId(id);

    if(!isValidId){
        throw new BadRequestException("Wrong mongoose ID Error. Please enter correct ID.")
    }

    const restaurant = await this.restaurantModel.findById(id);

    if (!restaurant) {
      throw new NotFoundException(`Not Found ${id} Restaurant`);
    }

    return restaurant;
  }

  async create(restaurant: Restaurant): Promise<Restaurant> {
    const res = await this.restaurantModel.create(restaurant);
    return res;
  }

  async update(id: string, restaurant: UpdateRestaurantDto): Promise<Restaurant | null> {
    const res = await this.restaurantModel.findByIdAndUpdate(
      id,
      { ...restaurant },
      {
        runValidators: true,
        returnDocument: 'after',
      },
    );

    return res;
  }

  async delete(id: string): Promise<Restaurant | null> {
    return await this.restaurantModel.findByIdAndDelete(id);
  }


  
}
