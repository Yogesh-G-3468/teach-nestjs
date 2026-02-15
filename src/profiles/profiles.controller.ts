import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Delete,
    Put,
    Query,
    UseGuards,
    HttpCode,
    ParseUUIDPipe,
    ParseIntPipe,
    NotFoundException,
    BadRequestException,
    HttpStatus,
} from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { AdminDeleteGuard } from './guards/admin-delete.guard';

// TEACHING NOTES:
// 1. @Controller('profiles') sets the base route prefix.
// 2. Dependency Injection: the service is injected via the constructor.

@Controller('profiles')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) { }

    @Post()
    create(@Body() createProfileDto: CreateProfileDto) {
        // TEACHING NOTES:
        // - DTO validation happens automatically before we get here (thanks to global pipe).
        return this.profilesService.create(createProfileDto);
    }

    @Get()
    findAll(
        @Query('location') location?: string,
        @Query('minNameLength', new ParseIntPipe({ optional: true })) minNameLength?: number
    ) {
        // TEACHING NOTES:
        // - Query params are strings by default. 
        // - ParseIntPipe transforms 'minNameLength' to number automatically.
        // - The 'optional: true' allows the param to be missing without error.
        return this.profilesService.findAll(minNameLength, location);
    }

    @Get(':id')
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        // TEACHING NOTES:
        // - ParseUUIDPipe ensures 'id' is a valid UUID version 4.
        // - If invalid, it throws 400 Bad Request before this code runs.
        return this.profilesService.findOne(id);
    }

    @Put(':id')
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateProfileDto: UpdateProfileDto,
    ) {
        return this.profilesService.update(id, updateProfileDto);
    }

    @Delete(':id')
    @UseGuards(AdminDeleteGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id', ParseUUIDPipe) id: string) {
        // TEACHING NOTES:
        // - @UseGuards applies the AdminDeleteGuard to this route only.
        // - @HttpCode(204) ensures we return "No Content" on success.
        // - Catching the generic Error from service and translating to HttpException.

        try {
            this.profilesService.remove(id);
        } catch (error) {
            // Demonstration of "Service throws Error -> Controller translates"
            // We catch the generic Error from service and throw a proper Nest HTTP exception.
            if (error instanceof Error && error.message.includes('not found')) {
                throw new NotFoundException(error.message);
            }
            throw error;
        }
    }
}
