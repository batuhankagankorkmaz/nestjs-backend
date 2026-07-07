import { CreateTodoDto } from '../dto/create-todo.dto';

export class CreateTodoCommand {
  constructor(public readonly userId: number, public readonly dto: CreateTodoDto) {}
}
