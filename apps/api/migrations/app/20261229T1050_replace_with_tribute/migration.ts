#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/3b894e78dac029eb6c8d6565ddd2073029ef4fd8a7c4bc727f0ed36f0ac58e7a/contract';
import endContract from '../../snapshots/3b894e78dac029eb6c8d6565ddd2073029ef4fd8a7c4bc727f0ed36f0ac58e7a/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/de0326a8209b6a1a2663b6c532079b8e86f21dae6728979fa9cb63826a867b5e/contract';
import startContract from '../../snapshots/de0326a8209b6a1a2663b6c532079b8e86f21dae6728979fa9cb63826a867b5e/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropTable({ schema: 'public', table: 'Post' }),
      this.dropTable({ schema: 'public', table: 'User' }),
      this.createTable({
        schema: 'public',
        table: 'Tribute',
        columns: [
          col('authorName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('favoriteCharacter', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('favoriteEra', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('forceSide', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('message', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('releaseYearMemory', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Tribute_favoriteEra_check_bf8184cc',
            sql`"favoriteEra" IN ('TRILOGIA_ORIGINAL', 'PRELUDIOS', 'SEQUENCIAS', 'SERIES_DERIVADOS')`,
          ),
          checkExpression(
            'Tribute_forceSide_check_8b78103f',
            sql`"forceSide" IN ('Luz', 'Sombrio', 'Cinza')`,
          ),
        ],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
