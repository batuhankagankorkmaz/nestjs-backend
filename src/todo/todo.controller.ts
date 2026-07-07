import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards, Request } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBearerAuth, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodoResponseDto } from './dto/todo-response.dto';
import { CreateTodoCommand } from './commands/create-todo.command';
import { UpdateTodoCommand } from './commands/update-todo.command';
import { RemoveTodoCommand } from './commands/remove-todo.command';
import { GetTodosQuery } from './queries/get-todos.query';
import { GetTodoQuery } from './queries/get-todo.query';

@ApiTags('todo')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('todo')
export class TodoController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Yeni todo oluştur' })
  @ApiCreatedResponse({ type: TodoResponseDto, description: 'Todo başarıyla oluşturuldu.' })
  create(@Request() req: any, @Body() dto: CreateTodoDto): Promise<TodoResponseDto> {
    return this.commandBus.execute(new CreateTodoCommand(req.user.userId, dto));
  }

  @Get()
  @ApiOperation({ summary: 'Tüm todoları listele' })
  @ApiOkResponse({ type: [TodoResponseDto], description: 'Tüm todolar listelendi.' })
  findAll(@Request() req: any): Promise<TodoResponseDto[]> {
    return this.queryBus.execute(new GetTodosQuery(req.user.userId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'ID ile todo getir' })
  @ApiOkResponse({ type: TodoResponseDto, description: 'Todo başarıyla getirildi.' })
  findOne(@Request() req: any, @Param('id') id: string): Promise<TodoResponseDto> {
    return this.queryBus.execute(new GetTodoQuery(req.user.userId, Number(id)));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mevcut todoyu güncelle' })
  @ApiOkResponse({ type: TodoResponseDto, description: 'Todo başarıyla güncellendi.' })
  update(@Request() req: any, @Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto): Promise<TodoResponseDto> {
    return this.commandBus.execute(new UpdateTodoCommand(req.user.userId, Number(id), updateTodoDto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'ID ile todo sil' })
  @ApiOkResponse({ type: TodoResponseDto, description: 'Todo başarıyla silindi.' })
  remove(@Request() req: any, @Param('id') id: string): Promise<TodoResponseDto> {
    return this.commandBus.execute(new RemoveTodoCommand(req.user.userId, Number(id)));
  }
}