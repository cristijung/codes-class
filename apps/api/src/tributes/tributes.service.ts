import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTributeDto } from './dto/create-tribute.dto.js';
import { UpdateTributeDto } from './dto/update-tribute.dto.js';

export type ForceSideValue = 'Luz' | 'Sombrio' | 'Cinza';
export type TributeEraValue =
  | 'TRILOGIA_ORIGINAL'
  | 'PRELUDIOS'
  | 'SEQUENCIAS'
  | 'SERIES_DERIVADOS';

export interface TributeRecord {
  id: string;
  authorName: string;
  favoriteEra: TributeEraValue;
  favoriteCharacter: string;
  releaseYearMemory: number;
  message: string;
  forceSide: ForceSideValue;
  createdAt: string | Date;
}

@Injectable()
export class TributesService {
  constructor(private readonly prisma: PrismaService) {}

  private async runQuery<T>(text: string, params: unknown[] = []): Promise<T[]> {
    const client = this.prisma.db as unknown as {
      sql?: (strings: TemplateStringsArray, ...values: unknown[]) => unknown;
      raw?: ((sql: string, values?: unknown[]) => unknown) | Record<string, unknown>;
      query?: (plan: unknown) => Promise<T[] | { rows?: T[] }>;
      execute?: (plan: unknown) => Promise<T[] | { rows?: T[] }>;
    };

    let plan: unknown;

    if (typeof client.raw === 'function') {
      plan = client.raw(text, params);
    } else if (typeof client.sql === 'function' && params.length === 0) {
      const strings = Object.assign([text], { raw: [text] }) as TemplateStringsArray;
      plan = client.sql(strings);
    } else {
      plan = { sql: text, params };
    }

    const rawResult =
      typeof client.query === 'function'
        ? await client.query(plan)
        : typeof client.execute === 'function'
          ? await client.execute(plan)
          : null;

    if (!rawResult) {
      throw new Error('Runtime do Prisma 8 sem query/execute disponível em src/prisma/db.ts.');
    }

    if (Array.isArray(rawResult)) {
      return rawResult;
    }

    return rawResult.rows ?? [];
  }

  async create(createTributeDto: CreateTributeDto): Promise<TributeRecord> {
    const payload = createTributeDto as unknown as Omit<TributeRecord, 'id' | 'createdAt'> & {
      id?: string;
    };

    const id = payload.id ?? randomUUID();

    const rows = await this.runQuery<TributeRecord>(
      `INSERT INTO "Tribute" (
        "id",
        "authorName",
        "favoriteEra",
        "favoriteCharacter",
        "releaseYearMemory",
        "message",
        "forceSide"
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *`,
      [
        id,
        payload.authorName,
        payload.favoriteEra,
        payload.favoriteCharacter,
        payload.releaseYearMemory,
        payload.message,
        payload.forceSide,
      ],
    );

    return rows[0];
  }

  async findAll(): Promise<TributeRecord[]> {
    return this.runQuery<TributeRecord>(
      `SELECT * FROM "Tribute" ORDER BY "createdAt" DESC`,
    );
  }

  async findOne(id: string): Promise<TributeRecord> {
    const rows = await this.runQuery<TributeRecord>(
      `SELECT * FROM "Tribute" WHERE "id" = $1 LIMIT 1`,
      [id],
    );

    if (!rows[0]) {
      throw new NotFoundException(`Tribute ${id} não encontrado.`);
    }

    return rows[0];
  }

  async update(id: string, updateTributeDto: UpdateTributeDto): Promise<TributeRecord> {
    const existing = await this.findOne(id);
    const payload = updateTributeDto as Partial<Omit<TributeRecord, 'id' | 'createdAt'>>;

    const rows = await this.runQuery<TributeRecord>(
      `UPDATE "Tribute"
      SET
        "authorName" = $2,
        "favoriteEra" = $3,
        "favoriteCharacter" = $4,
        "releaseYearMemory" = $5,
        "message" = $6,
        "forceSide" = $7
      WHERE "id" = $1
      RETURNING *`,
      [
        id,
        payload.authorName ?? existing.authorName,
        payload.favoriteEra ?? existing.favoriteEra,
        payload.favoriteCharacter ?? existing.favoriteCharacter,
        payload.releaseYearMemory ?? existing.releaseYearMemory,
        payload.message ?? existing.message,
        payload.forceSide ?? existing.forceSide,
      ],
    );

    return rows[0];
  }

  async remove(id: string): Promise<TributeRecord> {
    await this.findOne(id);

    const rows = await this.runQuery<TributeRecord>(
      `DELETE FROM "Tribute" WHERE "id" = $1 RETURNING *`,
      [id],
    );

    return rows[0];
  }
}
