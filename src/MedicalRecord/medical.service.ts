import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

@Injectable()
export class MedicalRecordService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async createMedicalRecord(pet_id: number, vet_id: number, diagnosis: string) {
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO MedicalRecord (pet_id, vet_id, diagnosis) VALUES (?, ?, ?)',
      [pet_id, vet_id, diagnosis],
    );
    return { record_id: result.insertId, pet_id, vet_id, diagnosis };
  }

  async findByPetId(pet_id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT record_id, pet_id, vet_id, diagnosis FROM MedicalRecord WHERE pet_id = ?',
      [pet_id],
    );
    return rows;
  }

  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT record_id, pet_id, vet_id, diagnosis FROM MedicalRecord WHERE record_id = ?',
      [id],
    );
    return rows[0];
  }

  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT record_id, pet_id, vet_id, diagnosis FROM MedicalRecord',
    );
    return rows;
  }

  async updateMedicalRecord(id: number, partial: { pet_id?: number; vet_id?: number; diagnosis?: string }) {
    const fields: string[] = [];
    const values: any[] = [];
    if (partial.pet_id !== undefined) {
      fields.push('pet_id = ?');
      values.push(partial.pet_id);
    }
    if (partial.vet_id !== undefined) {
      fields.push('vet_id = ?');
      values.push(partial.vet_id);
    }
    if (partial.diagnosis !== undefined) {
      fields.push('diagnosis = ?');
      values.push(partial.diagnosis);
    }
    if (fields.length === 0) return await this.findById(id);
    values.push(id);
    const sql = `UPDATE MedicalRecord SET ${fields.join(', ')} WHERE record_id = ?`;
    await this.pool().execute(sql, values);
    return this.findById(id);
  }

  async deleteMedicalRecord(id: number) {
    const [res] = await this.pool().execute<OkPacket>('DELETE FROM MedicalRecord WHERE record_id = ?', [id]);
    return res.affectedRows > 0;
  }
}