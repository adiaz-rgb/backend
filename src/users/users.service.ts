import {
  Injectable,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async createUser(username: string, password: string, role = 'user') {
    const hashed = await bcrypt.hash(password, 10);
    try {
      const [result] = await this.pool().execute<OkPacket>(
        'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
        [username, hashed, role],
      );
      return { id: result.insertId, username, role };
    } catch (err: any) {
      if (err?.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Username is already taken.');
      }
      console.error('createUser DB error:', err);
      throw new InternalServerErrorException(
        err?.sqlMessage || 'Database error while creating user',
      );
    }
  }
