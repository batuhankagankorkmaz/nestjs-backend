import { Test, TestingModule } from '@nestjs/testing';
import { UpdateTodoHandler } from './update-todo.handler';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateTodoCommand } from '../commands/update-todo.command';
import { TodoResponseDto } from '../dto/todo-response.dto';
import { NotFoundException } from '@nestjs/common';

const mockPrismaService = {
  todo: {
    findFirst: jest.fn(),
    update: jest.fn(),
  },
};

describe('UpdateTodoHandler', () => {
  let handler: UpdateTodoHandler;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UpdateTodoHandler,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    handler = module.get<UpdateTodoHandler>(UpdateTodoHandler);
    prisma = module.get(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should update a todo and return TodoResponseDto', async () => {
    const mockDate = new Date();
    const command = new UpdateTodoCommand(1, 1, { title: 'Updated Todo', completed: true });
    
    const existingTodo = {
      id: 1,
      title: 'Old Todo',
      description: null,
      completed: false,
      order: null,
      dueDate: null,
      reminder: null,
      userId: 1,
      createdAt: mockDate,
      updatedAt: mockDate,
    };

    const updatedTodo = {
      ...existingTodo,
      title: 'Updated Todo',
      completed: true,
      updatedAt: mockDate,
    };

    prisma.todo.findFirst.mockResolvedValue(existingTodo);
    prisma.todo.update.mockResolvedValue(updatedTodo);

    const result = await handler.execute(command);

    expect(prisma.todo.findFirst).toHaveBeenCalledWith({
      where: { id: 1, userId: 1 },
    });
    expect(prisma.todo.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { title: 'Updated Todo', completed: true },
    });
    expect(result).toBeInstanceOf(TodoResponseDto);
    expect(result.id).toEqual(1);
    expect(result.title).toEqual('Updated Todo');
    expect(result.completed).toEqual(true);
  });

  it('should throw NotFoundException if todo does not exist or does not belong to user', async () => {
    const command = new UpdateTodoCommand(1, 1, { title: 'Updated Todo' });

    prisma.todo.findFirst.mockResolvedValue(null);

    await expect(handler.execute(command)).rejects.toThrow(NotFoundException);
    expect(prisma.todo.update).not.toHaveBeenCalled();
  });
});
