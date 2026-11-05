import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { PetService } from './pet.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('pets')
export class PetController {
  constructor(private petService: PetService) {}

  // Get all pets (protected)
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.petService.getAll();
  }

  // Get single pet by id (protected)
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.petService.findById(+id);
  }

  // Create pet (open - for demo)[cite: 4]
  @Post()
  async create(@Body() body: { pet_name: string; breed_id: number; status?: 'Available' | 'Adopted'; rescued_date: string }) {
    return this.petService.createPet(body.pet_name, body.breed_id, body.status, body.rescued_date);
  }

  // Update pet (protected)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.petService.updatePet(+id, body);
  }

  // Delete pet (protected)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.petService.deletePet(+id);
  }
}