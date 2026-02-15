import { Module } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { ProfilesController } from './profiles.controller';

// TEACHING NOTES:
// 1. Feature modules encapsulate related code (Controller + Service).
// 2. We register components in 'controllers' and 'providers'.
// 3. This module is then imported by AppModule.

@Module({
    controllers: [ProfilesController],
    providers: [ProfilesService],
})
export class ProfilesModule { }
