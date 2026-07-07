import { Test, TestingModule } from '@nestjs/testing';
import { RemoveTodoHandler } from './remove-todo.handler';
import { PrismaService } from '../../prisma/prisma.service';
import { RemoveTodoCommand } from '../commands/remove-todo.command';
import { TodoResponseDto } from '../dto/todo-response.dto';
import { NotFoundException } from '@nestjs/common';

const mockPrismaService = {
  todo: {
    findFirst: jest.fn(),
    delete: jest.fn(),
  },
};

describe('RemoveTodoHandler', () => {
  let handler: RemoveTodoHandler;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RemoveTodoHandler,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    handler = module.get<RemoveTodoHandler>(RemoveTodoHandler);
    prisma = module.get(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should remove a todo and return TodoResponseDto', async () => {
    const mockDate = new Date();
    const command = new RemoveTodoCommand(1, 1);
    
    const existingTodo = {
      id: 1,
      title: 'Todo to delete',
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
    prisma.todo.delete.mockResolvedValue(existingTodo);

    const result = await handler.execute(command);

    expect(prisma.todo.findFirst).toHaveBeenCalledWith({
      where: { id: 1, userId: 1 },
    });
    expect(prisma.todo.delete).toHaveBeenCalledWith({
      where: { id: 1 },
    });
    expect(result).toBeInstanceOf(TodoResponseDto);
    expect(result.id).toEqual(1);
    expect(result.title).toEqual('Todo to delete');
  });

  it('should throw NotFoundException if todo does not exist or does not belong to user', async () => {
    const command = new RemoveTodoCommand(1, 1);

    prisma.todo.findFirst.mockResolvedValue(null);

    await expect(handler.execute(command)).rejects.toThrow(NotFoundException);
    expect(prisma.todo.delete).not.toHaveBeenCalled();
  });
});
