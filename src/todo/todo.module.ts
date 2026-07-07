import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TodoController } from './todo.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { CreateTodoHandler } from './handlers/create-todo.handler';
import { UpdateTodoHandler } from './handlers/update-todo.handler';
import { RemoveTodoHandler } from './handlers/remove-todo.handler';
import { GetTodosHandler } from './handlers/get-todos.handler';
import { GetTodoHandler } from './handlers/get-todo.handler';

const CommandHandlers = [CreateTodoHandler, UpdateTodoHandler, RemoveTodoHandler];
const QueryHandlers = [GetTodosHandler, GetTodoHandler];

@Module({
  imports: [PrismaModule, CqrsModule],
  controllers: [TodoController],
  providers: [...CommandHandlers, ...QueryHandlers],
})
export class TodoModule {}