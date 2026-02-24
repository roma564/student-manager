// group.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { GroupService } from './group.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('GroupService', () => {
  let service: GroupService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GroupService, PrismaService],
    }).compile();

    service = module.get<GroupService>(GroupService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should return all groups', async () => {
    const mockGroups = [
      { id: 'uuid-1', name: 'Math', startDate: new Date(), createdAt: new Date() },
      { id: 'uuid-2', name: 'Physics', startDate: new Date(), createdAt: new Date() },
    ];
    jest.spyOn(prisma.group, 'findMany').mockResolvedValue(mockGroups);

    const result = await service.findAll();
    expect(result).toEqual(mockGroups);
    expect(result.length).toBe(2);
  });

  it('should create a group', async () => {
    const mockGroup = { id: 'uuid-123', name: 'Biology', startDate: new Date(), createdAt: new Date() };
    jest.spyOn(prisma.group, 'create').mockResolvedValue(mockGroup);

    const result = await service.create({ name: 'Biology', startDate: new Date() });
    expect(result).toEqual(mockGroup);
    expect(result.name).toBe('Biology');
  });

  it('should return one group by id', async () => {
    const mockGroup = { id: 'uuid-1', name: 'Math', startDate: new Date(), createdAt: new Date() };
    jest.spyOn(prisma.group, 'findUnique').mockResolvedValue(mockGroup);

    const result = await service.findOne('uuid-1');
    expect(result).not.toBeNull(); 
    if (result) {
        expect(result.id).toBe('uuid-1');
        expect(result.name).toBe('Math');
    }
    });

});
