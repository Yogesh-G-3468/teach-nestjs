import { IsString, MinLength, IsOptional } from 'class-validator';

// TEACHING NOTES:
// 1. DTOs define the shape of data specifically for network transfer.
// 2. Class-validator decorators enforce rules before the handler code runs.
// 3. This guarantees we don't get junk data in our service.

export class CreateProfileDto {
    @IsString()
    @MinLength(3, { message: 'Display name is too short (min 3 chars)' })
    name: string;

    @IsString()
    description: string;

    @IsOptional()
    @IsString()
    location?: string;
}
