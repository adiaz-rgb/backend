import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

@Injectable()
export class VeterinarianService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async createVeterinarian(vet_name: string, license_no?: string, specialization = 'General') {
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO Veterinarian (vet_name, license_no, specialization) VALUES (?, ?, ?)',
      [vet_name, license_no || null, specialization],
    );
    return { vet_id: result.insertId, vet_name, license_no, specialization };
  }

  async findByLicenseNo(license_no: string) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT vet_id, vet_name, license_no, specialization FROM Veterinarian WHERE license_no = ?',
      [license_no],
    );
    return rows[0];
  }

  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT vet_id, vet_name, license_no, specialization FROM Veterinarian WHERE vet_id = ?',
      [id],
    );
    return rows[0];
  }

  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT vet_id, vet_name, license_no, specialization FROM Veterinarian',
    );
    return rows;
  }

  async updateVeterinarian(id: number, partial: { vet_name?: string; license_no?: string; specialization?: string }) {
    const fields: string[] = [];
    const values: any[] = [];
    if (partial.vet_name !== undefined) {
      fields.push('vet_name = ?');
      values.push(partial.vet_name);
    }
    if (partial.license_no !== undefined) {
      fields.push('license_no = ?');
      values.push(partial.license_no);
    }
    if (partial.specialization !== undefined) {
      fields.push('specialization = ?');
      values.push(partial.specialization);
    }
    if (fields.length === 0) return await this.findById(id);
    values.push(id);
    const sql = `UPDATE Veterinarian SET ${fields.join(', ')} WHERE vet_id = ?`;
    await this.pool().execute(sql, values);
    return this.findById(id);
  }

  async deleteVeterinarian(id: number) {
    const [res] = await this.pool().execute<OkPacket>('DELETE FROM Veterinarian WHERE vet_id = ?', [id]);
    return res.affectedRows > 0;
  }
}