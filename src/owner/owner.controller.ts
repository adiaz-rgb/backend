import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { OwnerService } from './owner.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('owners')
export class OwnerController {
  constructor(private ownerService: OwnerService) {}

  // Get all owners (protected)
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.ownerService.getAll();
  }

  // Get single owner by id (protected)
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.ownerService.findById(+id);
  }

  // Create owner (open - for demo)[cite: 2]
  @Post()
  async create(@Body() body: { full_name: string; email?: string; phone: string }) {
    return this.ownerService.createOwner(body.full_name, body.email, body.phone);
  }

  // Update owner (protected)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.ownerService.updateOwner(+id, body);
  }

  // Delete owner (protected)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.ownerService.deleteOwner(+id);
  }
}