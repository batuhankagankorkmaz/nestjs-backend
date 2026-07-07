import { Test, TestingModule } from '@nestjs/testing';
import { GetTodoHandler } from './get-todo.handler';
import { PrismaService } from '../../prisma/prisma.service';
import { GetTodoQuery } from '../queries/get-todo.query';
import { TodoResponseDto } from '../dto/todo-response.dto';

const mockPrismaService = {
  todo: {
    findFirst: jest.fn(),
  },
};

describe('GetTodoHandler', () => {
  let handler: GetTodoHandler;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetTodoHandler,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    handler = module.get<GetTodoHandler>(GetTodoHandler);
    prisma = module.get(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should get a todo and return TodoResponseDto', async () => {
    const mockDate = new Date();
    const query = new GetTodoQuery(1, 1);
    const existingTodo = {
      id: 1,
      title: 'Test Todo',
      description: null,
      completed: false,
      order: null,
      dueDate: null,
      reminder: null,
      userId: 1,
      createdAt: mockDate,
      updatedAt: mockDate,
    };

    prisma.todo.findFirst.mockResolvedValue(existingTodo);

    const result = await handler.execute(query);

    expect(prisma.todo.findFirst).toHaveBeenCalledWith({
      where: { id: 1, userId: 1 },
    });
    expect(result).toBeInstanceOf(TodoResponseDto);
    expect(result?.id).toEqual(1);
    expect(result?.title).toEqual('Test Todo');
  });

  it('should return null if todo not found', async () => {
    const query = new GetTodoQuery(1, 1);

    prisma.todo.findFirst.mockResolvedValue(null);

    const result = await handler.execute(query);

    expect(prisma.todo.findFirst).toHaveBeenCalledWith({
      where: { id: 1, userId: 1 },
    });
    expect(result).toBeNull();
  });
});
