import { UpdateTodoDto } from '../dto/update-todo.dto';

export class UpdateTodoCommand {
  constructor(public readonly userId: number, public readonly id: number, public readonly dto: UpdateTodoDto) {}
}
