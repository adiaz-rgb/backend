import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

@Injectable()
export class PetService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async createPet(pet_name: string, breed_id: number, status = 'Available', rescued_date: string) {
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO Pet (pet_name, breed_id, status, rescued_date) VALUES (?, ?, ?, ?)',
      [pet_name, breed_id, status, rescued_date],
    );
    return { pet_id: result.insertId, pet_name, breed_id, status, rescued_date };
  }

  async findByName(pet_name: string) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT pet_id, pet_name, breed_id, status, rescued_date FROM Pet WHERE pet_name = ?',
      [pet_name],
    );
    return rows[0];
  }

  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT pet_id, pet_name, breed_id, status, rescued_date FROM Pet WHERE pet_id = ?',
      [id],
    );
    return rows[0];
  }

  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT pet_id, pet_name, breed_id, status, rescued_date FROM Pet',
    );
    return rows;
  }

  async updatePet(id: number, partial: { pet_name?: string; breed_id?: number; status?: 'Available' | 'Adopted'; rescued_date?: string }) {
    const fields: string[] = [];
    const values: any[] = [];
    if (partial.pet_name !== undefined) {
      fields.push('pet_name = ?');
      values.push(partial.pet_name);
    }
    if (partial.breed_id !== undefined) {
      fields.push('breed_id = ?');
      values.push(partial.breed_id);
    }
    if (partial.status !== undefined) {
      fields.push('status = ?');
      values.push(partial.status);
    }
    if (partial.rescued_date !== undefined) {
      fields.push('rescued_date = ?');
      values.push(partial.rescued_date);
    }
    if (fields.length === 0) return await this.findById(id);
    values.push(id);
    const sql = `UPDATE Pet SET ${fields.join(', ')} WHERE pet_id = ?`;
    await this.pool().execute(sql, values);
    return this.findById(id);
  }

  async deletePet(id: number) {
    const [res] = await this.pool().execute<OkPacket>('DELETE FROM Pet WHERE pet_id = ?', [id]);
    return res.affectedRows > 0;
  }
}