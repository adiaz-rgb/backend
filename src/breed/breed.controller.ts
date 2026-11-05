import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { BreedService } from './breed.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('breeds')
export class BreedController {
  constructor(private breedsService: BreedService) {}

  // Get all breeds (protected)
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.breedsService.getAll();
  }

  // Get single breed by id (protected)
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.breedsService.findById(+id);
  }

  // Create breed (open - for demo)[cite: 1]
  @Post()
  async create(@Body() body: { breed_name: string; species?: 'Dog' | 'Cat' | 'Other' }) {
    return this.breedsService.createBreed(body.breed_name, body.species);
  }

  // Update breed (protected)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.breedsService.updateBreed(+id, body);
  }

  // Delete breed (protected)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.breedsService.deleteBreed(+id);
  }
}