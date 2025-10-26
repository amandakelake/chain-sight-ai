import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import clerkConfig from '../config/clerk.config';
import { ClerkService } from './clerk.service';

@Global()
@Module({
  imports: [ConfigModule.forFeature(clerkConfig)],
  providers: [ClerkService],
  exports: [ClerkService],
})
export class ClerkModule {}
