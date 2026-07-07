import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateTodoCommand } from '../commands/create-todo.command';
import { PrismaService } from '../../prisma/prisma.service';
import { TodoResponseDto } from '../dto/todo-response.dto';

@CommandHandler(CreateTodoCommand)
export class CreateTodoHandler implements ICommandHandler<CreateTodoCommand> {
  constructor(private readonly prisma: PrismaService) {}

  async execute(command: CreateTodoCommand): Promise<TodoResponseDto> {
    const todo = await this.prisma.todo.create({
      data: {
        ...command.dto,
        userId: command.userId,
      },
    });
    return new TodoResponseDto(todo);
  }
}
