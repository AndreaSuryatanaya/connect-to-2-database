import { Injectable } from '@nestjs/common';
import { StaffPrismaService } from './config/database/staff-prisma.service';
import { UserPrismaService } from './config/database/user-prisma.service';

@Injectable()
export class AppService {
  constructor(
    private readonly userDb: UserPrismaService,
    private readonly staffDb: StaffPrismaService,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  async getData() {
    const [users, staffs] = await Promise.all([
      this.userDb.user.findMany(),
      this.staffDb.staff.findMany(),
    ]);

    return {
      users,
      staffs,
    };
  }
}
