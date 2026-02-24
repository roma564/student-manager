import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { GroupService } from './group.service';

@Controller('groups')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  @Post()
  create(@Body() dto: { name: string; startDate: Date }) {
    return this.groupService.create({
      name: dto.name,
      startDate: new Date(dto.startDate),
    });
  }

  @Get()
  findAll() {
    return this.groupService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.groupService.findOne(id);
  }
}
