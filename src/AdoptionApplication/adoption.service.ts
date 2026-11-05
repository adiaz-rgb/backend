import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

@Injectable()
export class AdoptionApplicationService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async createAdoptionApplication(pet_id: number, owner_id: number, status = 'Pending') {
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO AdoptionApplication (pet_id, owner_id, status) VALUES (?, ?, ?)',
      [pet_id, owner_id, status],
    );
    return { adoption_id: result.insertId, pet_id, owner_id, status };
  }

  async findByPetId(pet_id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT adoption_id, pet_id, owner_id, status FROM AdoptionApplication WHERE pet_id = ?',
      [pet_id],
    );
    return rows[0];
  }

  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT adoption_id, pet_id, owner_id, status FROM AdoptionApplication WHERE adoption_id = ?',
      [id],
    );
    return rows[0];
  }

  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT adoption_id, pet_id, owner_id, status FROM AdoptionApplication',
    );
    return rows;
  }

  async updateAdoptionApplication(id: number, partial: { pet_id?: number; owner_id?: number; status?: 'Pending' | 'Approved' }) {
    const fields: string[] = [];
    const values: any[] = [];
    if (partial.pet_id !== undefined) {
      fields.push('pet_id = ?');
      values.push(partial.pet_id);
    }
    if (partial.owner_id !== undefined) {
      fields.push('owner_id = ?');
      values.push(partial.owner_id);
    }
    if (partial.status !== undefined) {
      fields.push('status = ?');
      values.push(partial.status);
    }
    if (fields.length === 0) return await this.findById(id);
    values.push(id);
    const sql = `UPDATE AdoptionApplication SET ${fields.join(', ')} WHERE adoption_id = ?`;
    await this.pool().execute(sql, values);
    return this.findById(id);
  }

  async deleteAdoptionApplication(id: number) {
    const [res] = await this.pool().execute<OkPacket>('DELETE FROM AdoptionApplication WHERE adoption_id = ?', [id]);
    return res.affectedRows > 0;
  }
}