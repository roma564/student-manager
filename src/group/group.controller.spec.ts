import { Test, TestingModule } from '@nestjs/testing';
import { GroupController } from './group.controller';
import { GroupService } from './group.service';

describe('GroupController', () => {
  let controller: GroupController;
  let service: GroupService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GroupController],
      providers: [
        {
          provide: GroupService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<GroupController>(GroupController);
    service = module.get<GroupService>(GroupService);
  });

  it('should create a group', async () => {
    const dto = { name: 'Math', startDate: new Date() };
    const mockGroup = { id: 'uuid-1', ...dto, createdAt: new Date() };

    (service.create as jest.Mock).mockResolvedValue(mockGroup);

    const result = await controller.create(dto);
    expect(result).toEqual(mockGroup);
    expect(service.create).toHaveBeenCalledWith({
      name: dto.name,
      startDate: dto.startDate,
    });
  });

  it('should return all groups', async () => {
    const mockGroups = [
      { id: 'uuid-1', name: 'Math', startDate: new Date(), createdAt: new Date() },
      { id: 'uuid-2', name: 'Physics', startDate: new Date(), createdAt: new Date() },
    ];
    (service.findAll as jest.Mock).mockResolvedValue(mockGroups);

    const result = await controller.findAll();
    expect(result).toEqual(mockGroups);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should return one group by id', async () => {
    const mockGroup = { id: 'uuid-1', name: 'Math', startDate: new Date(), createdAt: new Date() };
    (service.findOne as jest.Mock).mockResolvedValue(mockGroup);

    const result = await controller.findOne('uuid-1');
    expect(result).toEqual(mockGroup);
    expect(service.findOne).toHaveBeenCalledWith('uuid-1');
  });
});
