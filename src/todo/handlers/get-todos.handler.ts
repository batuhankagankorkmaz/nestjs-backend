import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetTodosQuery } from '../queries/get-todos.query';
import { PrismaService } from '../../prisma/prisma.service';
import { TodoResponseDto } from '../dto/todo-response.dto';

@QueryHandler(GetTodosQuery)
export class GetTodosHandler implements IQueryHandler<GetTodosQuery> {
  constructor(private readonly prisma: PrismaService) {}

  async execute(query: GetTodosQuery): Promise<TodoResponseDto[]> {
    const todos = await this.prisma.todo.findMany({
      where: { userId: query.userId },
      orderBy: { order: 'asc' },
    });
    return todos.map(todo => new TodoResponseDto(todo));
  }
}
