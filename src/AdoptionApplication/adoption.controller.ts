import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AdoptionApplicationService } from './adoption.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('adoption-applications')
export class AdoptionApplicationController {
  constructor(private adoptionApplicationService: AdoptionApplicationService) {}

  // Get all adoption applications (protected)
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.adoptionApplicationService.getAll();
  }

  // Get single adoption application by id (protected)
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.adoptionApplicationService.findById(+id);
  }

  // Create adoption application (open - for demo)[cite: 5]
  @Post()
  async create(@Body() body: { pet_id: number; owner_id: number; status?: 'Pending' | 'Approved' }) {
    return this.adoptionApplicationService.createAdoptionApplication(body.pet_id, body.owner_id, body.status);
  }

  // Update adoption application (protected)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.adoptionApplicationService.updateAdoptionApplication(+id, body);
  }

  // Delete adoption application (protected)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.adoptionApplicationService.deleteAdoptionApplication(+id);
  }
}