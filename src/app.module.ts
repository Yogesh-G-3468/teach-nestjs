import { Module } from '@nestjs/common';
import { ProfilesModule } from './profiles/profiles.module';

// TEACHING NOTES:
// 1. The root module manages imports of feature modules.
// 2. Explain the metadata structure: imports, controllers, providers.
// 3. Show how ProfilesModule is just another building block here.

@Module({
    imports: [ProfilesModule],
    controllers: [],
    providers: [],
})
export class AppModule { }
