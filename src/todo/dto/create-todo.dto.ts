import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTodoDto {
  @ApiProperty({ description: 'Görevin başlığı' })
  title!: string;

  @ApiPropertyOptional({ description: 'Görevin detaylı açıklaması' })
  description?: string;

  @ApiPropertyOptional({ description: 'Görevin tamamlanıp tamamlanmadığı', default: false })
  completed?: boolean;

  @ApiPropertyOptional({ description: 'Görevin sıralaması', type: Number, example: 1.5 })
  order?: number;

  @ApiPropertyOptional({ description: 'Görevin bitiş tarihi', type: String, format: 'date-time', example: '2026-07-02T12:00:00Z' })
  dueDate?: Date | string;

  @ApiPropertyOptional({ description: 'Hatırlatma zamanı', type: String, format: 'date-time', example: '2026-07-03T09:00:00Z' })
  reminder?: Date | string;
}