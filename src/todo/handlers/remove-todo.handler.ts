import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { RemoveTodoCommand } from '../commands/remove-todo.command';
import { PrismaService } from '../../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { TodoResponseDto } from '../dto/todo-response.dto';

@CommandHandler(RemoveTodoCommand)
export class RemoveTodoHandler implements ICommandHandler<RemoveTodoCommand> {
  constructor(private readonly prisma: PrismaService) {}

  async execute(command: RemoveTodoCommand): Promise<TodoResponseDto> {
    const todo = await this.prisma.todo.findFirst({
      where: { id: command.id, userId: command.userId },
    });
    if (!todo) {
      throw new NotFoundException('Todo bulunamadı veya yetkiniz yok');
    }
    const deletedTodo = await this.prisma.todo.delete({
      where: { id: command.id },
    });
    return new TodoResponseDto(deletedTodo);
  }
}
