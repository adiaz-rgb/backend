import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

@Injectable()
export class OwnerService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async createOwner(full_name: string, email?: string, phone?: string) {
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO Owner (full_name, email, phone) VALUES (?, ?, ?)',
      [full_name, email || null, phone],
    );
    return { owner_id: result.insertId, full_name, email, phone };
  }

  async findByEmail(email: string) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT owner_id, full_name, email, phone, registration_date FROM Owner WHERE email = ?',
      [email],
    );
    return rows[0];
  }

  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT owner_id, full_name, email, phone, registration_date FROM Owner WHERE owner_id = ?',
      [id],
    );
    return rows[0];
  }

  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT owner_id, full_name, email, phone, registration_date FROM Owner',
    );
    return rows;
  }

  async updateOwner(id: number, partial: { full_name?: string; email?: string; phone?: string }) {
    const fields: string[] = [];
    const values: any[] = [];
    if (partial.full_name !== undefined) {
      fields.push('full_name = ?');
      values.push(partial.full_name);
    }
    if (partial.email !== undefined) {
      fields.push('email = ?');
      values.push(partial.email);
    }
    if (partial.phone !== undefined) {
      fields.push('phone = ?');
      values.push(partial.phone);
    }
    if (fields.length === 0) return await this.findById(id);
    values.push(id);
    const sql = `UPDATE Owner SET ${fields.join(', ')} WHERE owner_id = ?`;
    await this.pool().execute(sql, values);
    return this.findById(id);
  }

  async deleteOwner(id: number) {
    const [res] = await this.pool().execute<OkPacket>('DELETE FROM Owner WHERE owner_id = ?', [id]);
    return res.affectedRows > 0;
  }
}