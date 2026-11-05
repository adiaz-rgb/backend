import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { VeterinarianService } from './veterinarian.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('veterinarians')
export class VeterinarianController {
  constructor(private veterinarianService: VeterinarianService) {}

  // Get all veterinarians (protected)
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.veterinarianService.getAll();
  }

  // Get single veterinarian by id (protected)
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.veterinarianService.findById(+id);
  }

  // Create veterinarian (open - for demo)[cite: 3]
  @Post()
  async create(@Body() body: { vet_name: string; license_no?: string; specialization?: string }) {
    return this.veterinarianService.createVeterinarian(body.vet_name, body.license_no, body.specialization);
  }

  // Update veterinarian (protected)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.veterinarianService.updateVeterinarian(+id, body);
  }

  // Delete veterinarian (protected)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.veterinarianService.deleteVeterinarian(+id);
  }
}