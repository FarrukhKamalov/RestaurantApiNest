import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { Restaurant } from './schemas/restaurant.schema';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import APIFeatures from 'src/utils/apiFeatures.utils';
import { FileInterceptor } from '@nestjs/platform-express';
@Controller('restaurants')
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Get()
  public async getAllRestaurants(@Query() query): Promise<Restaurant[]> {
    return this.restaurantService.findAll(query);
  }

  @Get(':id')
  public async getOneRestaurant(@Param('id') id: string): Promise<Restaurant> {
    return this.restaurantService.findById(id);
  }

  @Post()
  public async createRestaurant(
    @Body() restaurant: CreateRestaurantDto,
  ): Promise<Restaurant> {
    const location = await APIFeatures.getRestaurantLocation(
      restaurant.address,
    );
    const data = Object.assign(restaurant, { location });
    return this.restaurantService.create(data);
  }

  @Put(':id')
  public async updateRestaurant(
    @Param('id') id: string,
    @Body() restaurant: UpdateRestaurantDto,
  ): Promise<Restaurant | null> {
    await this.restaurantService.findById(id);

    return this.restaurantService.update(id, restaurant);
  }

  @Delete(':id')
  public async deleteRestaurant(@Param('id') id: string): Promise<any> {
    const restaurant = await this.restaurantService.delete(id);

    if (restaurant) {
      return {
        deleted: true,
      };
    }
  }

  @Put('upload/:id')
  @UseInterceptors(FileInterceptor('files'))
  public async uploadFiles(
    @Param('id') id: string,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    console.log(id);
    console.log(files);
  }
}
