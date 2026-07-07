import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateTodoCommand } from '../commands/update-todo.command';
import { PrismaService } from '../../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { TodoResponseDto } from '../dto/todo-response.dto';

@CommandHandler(UpdateTodoCommand)
export class UpdateTodoHandler implements ICommandHandler<UpdateTodoCommand> {
  constructor(private readonly prisma: PrismaService) {}

  async execute(command: UpdateTodoCommand): Promise<TodoResponseDto> {
    const todo = await this.prisma.todo.findFirst({
      where: { id: command.id, userId: command.userId },
    });
    if (!todo) {
      throw new NotFoundException('Todo bulunamadı veya yetkiniz yok');
    }
    const updatedTodo = await this.prisma.todo.update({
      where: { id: command.id },
      data: command.dto,
    });
    return new TodoResponseDto(updatedTodo);
  }
}
