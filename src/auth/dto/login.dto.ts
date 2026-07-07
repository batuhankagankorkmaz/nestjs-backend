import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ description: 'Kullanıcı email adresi', example: 'user@example.com' })
  email!: string;

  @ApiProperty({ description: 'Kullanıcı şifresi', example: 'strongpassword' })
  password!: string;
}
