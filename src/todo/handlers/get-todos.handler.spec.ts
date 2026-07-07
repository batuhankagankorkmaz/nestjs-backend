import { Test, TestingModule } from '@nestjs/testing';
import { GetTodosHandler } from './get-todos.handler';
import { PrismaService } from '../../prisma/prisma.service';
import { GetTodosQuery } from '../queries/get-todos.query';
import { TodoResponseDto } from '../dto/todo-response.dto';

const mockPrismaService = {
  todo: {
    findMany: jest.fn(),
  },
};

describe('GetTodosHandler', () => {
  let handler: GetTodosHandler;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetTodosHandler,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    handler = module.get<GetTodosHandler>(GetTodosHandler);
    prisma = module.get(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should get todos and return TodoResponseDto array', async () => {
    const mockDate = new Date();
    const query = new GetTodosQuery(1);
    const existingTodos = [
      {
        id: 1,
        title: 'Test Todo 1',
        description: null,
        completed: false,
        order: null,
        dueDate: null,
        reminder: null,
        userId: 1,
        createdAt: mockDate,
        updatedAt: mockDate,
      },
      {
        id: 2,
        title: 'Test Todo 2',
        description: null,
        completed: true,
        order: null,
        dueDate: null,
        reminder: null,
        userId: 1,
        createdAt: mockDate,
        updatedAt: mockDate,
      }
    ];

    prisma.todo.findMany.mockResolvedValue(existingTodos);

    const result = await handler.execute(query);

    expect(prisma.todo.findMany).toHaveBeenCalledWith({
      where: { userId: 1 },
      orderBy: { order: 'asc' },
    });
    expect(result.length).toBe(2);
    expect(result[0]).toBeInstanceOf(TodoResponseDto);
    expect(result[0].id).toEqual(1);
    expect(result[1].id).toEqual(2);
  });
});
