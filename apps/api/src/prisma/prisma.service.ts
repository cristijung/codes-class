import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { contract, db } from './db.js';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  public readonly contract = contract;
  public readonly db = db;

  async onModuleInit(): Promise<void> {
    if (typeof this.db.connect === 'function') {
      await this.db.connect();
    }
  }

  async onModuleDestroy(): Promise<void> {
    if (typeof this.db.close === 'function') {
      await this.db.close();
    }
  }
}
