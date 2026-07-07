import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetTodoQuery } from '../queries/get-todo.query';
import { PrismaService } from '../../prisma/prisma.service';
import { TodoResponseDto } from '../dto/todo-response.dto';

@QueryHandler(GetTodoQuery)
export class GetTodoHandler implements IQueryHandler<GetTodoQuery> {
  constructor(private readonly prisma: PrismaService) {}

  async execute(query: GetTodoQuery): Promise<TodoResponseDto | null> {
    const todo = await this.prisma.todo.findFirst({
      where: { id: query.id, userId: query.userId }
    });
    return todo ? new TodoResponseDto(todo) : null;
  }
}
