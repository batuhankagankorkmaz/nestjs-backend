export class RemoveTodoCommand {
  constructor(public readonly userId: number, public readonly id: number) {}
}
