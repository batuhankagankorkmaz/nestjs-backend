import { Test, TestingModule } from '@nestjs/testing';
import { CreateTodoHandler } from './create-todo.handler';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTodoCommand } from '../commands/create-todo.command';
import { TodoResponseDto } from '../dto/todo-response.dto';

const mockPrismaService = {
  todo: {
    create: jest.fn(),
  },
};

describe('CreateTodoHandler', () => {
  let handler: CreateTodoHandler;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateTodoHandler,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    handler = module.get<CreateTodoHandler>(CreateTodoHandler);
    prisma = module.get(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create a todo and return TodoResponseDto', async () => {
    const mockDate = new Date();
    const command = new CreateTodoCommand(1, { title: 'Test Todo' });
    const createdTodo = {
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

    prisma.todo.create.mockResolvedValue(createdTodo);

    const result = await handler.execute(command);

    expect(prisma.todo.create).toHaveBeenCalledWith({
      data: {
        title: 'Test Todo',
        userId: 1,
      },
    });
    expect(result).toBeInstanceOf(TodoResponseDto);
    expect(result.id).toEqual(1);
    expect(result.title).toEqual('Test Todo');
  });
});
