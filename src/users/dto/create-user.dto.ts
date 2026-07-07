import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: 'Kullanıcı email adresi', example: 'user@example.com' })
  email!: string;

  @ApiProperty({ description: 'Kullanıcı şifresi', example: 'strongpassword' })
  password!: string;

  @ApiPropertyOptional({ description: 'Kullanıcı adı', example: 'Ahmet Yılmaz' })
  name?: string;
}
