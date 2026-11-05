    import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

@Injectable()
export class BreedService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async createBreed(breed_name: string, species = 'Cat') {
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO Breed (breed_name, species) VALUES (?, ?)',
      [breed_name, species],
    );
    return { breed_id: result.insertId, breed_name, species };
  }

  async findByName(breed_name: string) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT breed_id, breed_name, species FROM Breed WHERE breed_name = ?',
      [breed_name],
    );
    return rows[0];
  }

  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT breed_id, breed_name, species FROM Breed WHERE breed_id = ?',
      [id],
    );
    return rows[0];
  }

  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT breed_id, breed_name, species FROM Breed',
    );
    return rows;
  }

  async updateBreed(id: number, partial: { breed_name?: string; species?: 'Dog' | 'Cat' | 'Other' }) {
    const fields: string[] = [];
    const values: any[] = [];
    if (partial.breed_name) {
      fields.push('breed_name = ?');
      values.push(partial.breed_name);
    }
    if (partial.species) {
      fields.push('species = ?');
      values.push(partial.species);
    }
    if (fields.length === 0) return await this.findById(id);
    values.push(id);
    const sql = `UPDATE Breed SET ${fields.join(', ')} WHERE breed_id = ?`;
    await this.pool().execute(sql, values);
    return this.findById(id);
  }

  async deleteBreed(id: number) {
    const [res] = await this.pool().execute<OkPacket>('DELETE FROM Breed WHERE breed_id = ?', [id]);
    return res.affectedRows > 0;
  }
}