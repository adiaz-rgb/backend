import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { MedicalRecordService } from './medical.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('medical-records')
export class MedicalRecordController {
  constructor(private medicalRecordService: MedicalRecordService) {}

  // Get all medical records (protected)
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.medicalRecordService.getAll();
  }

  // Get single medical record by id (protected)
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.medicalRecordService.findById(+id);
  }

  // Create medical record (open - for demo)[cite: 6]
  @Post()
  async create(@Body() body: { pet_id: number; vet_id: number; diagnosis: string }) {
    return this.medicalRecordService.createMedicalRecord(body.pet_id, body.vet_id, body.diagnosis);
  }

  // Update medical record (protected)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.medicalRecordService.updateMedicalRecord(+id, body);
  }

  // Delete medical record (protected)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.medicalRecordService.deleteMedicalRecord(+id);
  }
}