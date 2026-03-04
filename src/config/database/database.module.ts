import { Global, Module } from '@nestjs/common';
import { UserPrismaService } from './user-prisma.service';
import { StaffPrismaService } from './staff-prisma.service';

@Global()
@Module({
  providers: [UserPrismaService, StaffPrismaService],
  exports: [UserPrismaService, StaffPrismaService],
})
export class DatabaseModule {}
