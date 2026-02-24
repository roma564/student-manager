import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service'; 

@Injectable()
export class GroupService {
  constructor(private prisma: PrismaService) {}

  create(data: { name: string; startDate: Date }) {
    return this.prisma.group.create({ data });
  }

  findAll() {
    return this.prisma.group.findMany();
  }

  findOne(id: string) {
    return this.prisma.group.findUnique({ where: { id } });
  }
}
