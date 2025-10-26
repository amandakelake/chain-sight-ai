import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from '../config/database.config';
import { DRIZZLE_DB } from './database.constants';
import { DrizzleService } from './drizzle.service';

@Global()
@Module({
  imports: [ConfigModule.forFeature(databaseConfig)],
  providers: [
    DrizzleService,
    {
      provide: DRIZZLE_DB,
      useFactory: (drizzleService: DrizzleService) => drizzleService.getClient(),
      inject: [DrizzleService],
    },
  ],
  exports: [DrizzleService, DRIZZLE_DB],
})
export class DatabaseModule {}
