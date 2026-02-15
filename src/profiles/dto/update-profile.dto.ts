// Mapped types would be cleaner but requiring @nestjs/mapped-types

import { IsString, IsOptional, MinLength } from 'class-validator';

// TEACHING NOTES:
// 1. Update DTOs often resemble Create DTOs but with optional fields.
// 2. Start simple: manual definition. Later show MappedTypes.
// 3. We allow partial updates here.

export class UpdateProfileDto {
    @IsOptional()
    @IsString()
    @MinLength(3)
    name?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    location?: string;
}
