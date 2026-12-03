import { ApiProperty } from '@nestjs/swagger';

export class AuthUserDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid',
    description: 'Unique user identifier',
  })
  id: string;

  @ApiProperty({
    example: 'jane.doe@example.com',
    description: 'User email address',
  })
  email: string;

  @ApiProperty({
    example: 'Jane Doe',
    description: 'User display name',
  })
  name: string;
}

export class TokenPairDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'Short-lived JWT access token',
  })
  accessToken: string;

  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'Long-lived JWT refresh token',
  })
  refreshToken: string;
}

export class AuthResponseDto extends TokenPairDto {
  @ApiProperty({ type: AuthUserDto })
  user: AuthUserDto;
}

export class UserProfileDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid',
    description: 'Authenticated user ID from JWT subject claim',
  })
  userId: string;

  @ApiProperty({
    example: 'jane.doe@example.com',
    description: 'Authenticated user email address',
  })
  email: string;
}
