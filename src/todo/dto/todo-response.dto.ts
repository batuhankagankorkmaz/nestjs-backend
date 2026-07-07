import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class TodoResponseDto {
  @ApiProperty({ description: 'Todo ID', example: 1 })
  id: number;

  @ApiProperty({ description: 'Todo başlığı', example: 'Alışveriş yap' })
  title: string;

  @ApiPropertyOptional({ description: 'Todo açıklaması', example: 'Marketten süt ve ekmek al' })
  description?: string | null;

  @ApiProperty({ description: 'Tamamlanma durumu', example: false })
  completed: boolean;

  @ApiPropertyOptional({ description: 'Sıralama', example: 1.5 })
  order?: number | null;

  @ApiPropertyOptional({ description: 'Bitiş tarihi', type: Date, example: '2023-12-31T23:59:59.000Z' })
  dueDate?: Date | null;

  @ApiPropertyOptional({ description: 'Hatırlatıcı zamanı', type: Date, example: '2023-12-31T20:00:00.000Z' })
  reminder?: Date | null;

  @ApiPropertyOptional({ description: 'Kullanıcı ID' })
  userId?: number | null;

  @ApiProperty({ description: 'Oluşturulma tarihi' })
  createdAt: Date;

  @ApiProperty({ description: 'Güncellenme tarihi' })
  updatedAt: Date;

  constructor(partial: Partial<TodoResponseDto>) {
    Object.assign(this, partial);
  }
}
