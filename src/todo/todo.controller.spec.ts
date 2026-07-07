import { Test, TestingModule } from '@nestjs/testing';
import { TodoController } from './todo.controller';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodoResponseDto } from './dto/todo-response.dto';
import { CreateTodoCommand } from './commands/create-todo.command';
import { GetTodosQuery } from './queries/get-todos.query';
import { GetTodoQuery } from './queries/get-todo.query';
import { UpdateTodoCommand } from './commands/update-todo.command';
import { RemoveTodoCommand } from './commands/remove-todo.command';

describe('TodoController', () => {
  let controller: TodoController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  const mockCommandBus = {
    execute: jest.fn(),
  };

  const mockQueryBus = {
    execute: jest.fn(),
  };

  const mockUser = { userId: 1 };
  const mockDate = new Date();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodoController],
      providers: [
        { provide: CommandBus, useValue: mockCommandBus },
        { provide: QueryBus, useValue: mockQueryBus },
      ],
    }).compile();

    controller = module.get<TodoController>(TodoController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should dispatch CreateTodoCommand and return result', async () => {
      const dto: CreateTodoDto = { title: 'Test Todo' };
      const expectedResponse = new TodoResponseDto({ id: 1, title: 'Test Todo', completed: false, createdAt: mockDate, updatedAt: mockDate });
      
      mockCommandBus.execute.mockResolvedValue(expectedResponse);

      const result = await controller.create({ user: mockUser }, dto);

      expect(commandBus.execute).toHaveBeenCalledWith(new CreateTodoCommand(mockUser.userId, dto));
      expect(result).toEqual(expectedResponse);
    });
  });

  describe('findAll', () => {
    it('should dispatch GetTodosQuery and return result', async () => {
      const expectedResponse = [
        new TodoResponseDto({ id: 1, title: 'Test Todo 1', completed: false, createdAt: mockDate, updatedAt: mockDate }),
        new TodoResponseDto({ id: 2, title: 'Test Todo 2', completed: true, createdAt: mockDate, updatedAt: mockDate })
      ];

      mockQueryBus.execute.mockResolvedValue(expectedResponse);

      const result = await controller.findAll({ user: mockUser });

      expect(queryBus.execute).toHaveBeenCalledWith(new GetTodosQuery(mockUser.userId));
      expect(result).toEqual(expectedResponse);
    });
  });

  describe('findOne', () => {
    it('should dispatch GetTodoQuery and return result', async () => {
      const expectedResponse = new TodoResponseDto({ id: 1, title: 'Test Todo', completed: false, createdAt: mockDate, updatedAt: mockDate });

      mockQueryBus.execute.mockResolvedValue(expectedResponse);

      const result = await controller.findOne({ user: mockUser }, '1');

      expect(queryBus.execute).toHaveBeenCalledWith(new GetTodoQuery(mockUser.userId, 1));
      expect(result).toEqual(expectedResponse);
    });
  });

  describe('update', () => {
    it('should dispatch UpdateTodoCommand and return result', async () => {
      const dto: UpdateTodoDto = { title: 'Updated Todo', completed: true };
      const expectedResponse = new TodoResponseDto({ id: 1, title: 'Updated Todo', completed: true, createdAt: mockDate, updatedAt: mockDate });

      mockCommandBus.execute.mockResolvedValue(expectedResponse);

      const result = await controller.update({ user: mockUser }, '1', dto);

      expect(commandBus.execute).toHaveBeenCalledWith(new UpdateTodoCommand(mockUser.userId, 1, dto));
      expect(result).toEqual(expectedResponse);
    });
  });

  describe('remove', () => {
    it('should dispatch RemoveTodoCommand and return result', async () => {
      const expectedResponse = new TodoResponseDto({ id: 1, title: 'Test Todo', completed: false, createdAt: mockDate, updatedAt: mockDate });

      mockCommandBus.execute.mockResolvedValue(expectedResponse);

      const result = await controller.remove({ user: mockUser }, '1');

      expect(commandBus.execute).toHaveBeenCalledWith(new RemoveTodoCommand(mockUser.userId, 1));
      expect(result).toEqual(expectedResponse);
    });
  });
});
