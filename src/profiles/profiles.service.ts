import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { randomUUID } from 'crypto';

export interface Profile {
    id: string;
    name: string;
    description: string;
    location?: string;
    createdAt: Date;
}

// TEACHING NOTES:
// 1. @Injectable() marks this class as a provider managed by Nest DI.
// 2. We use a private array to simulate a database.
// 3. Business logic (validation, data manipulation) lives here, not in the controller.

@Injectable()
export class ProfilesService {
    private profiles: Profile[] = [];

    constructor() {
        // Seed data
        this.profiles.push(
            { id: randomUUID(), name: 'Alice Wrapper', description: 'Fullstack TS dev', location: 'Wonderland', createdAt: new Date() },
            { id: randomUUID(), name: 'Bob Builder', description: 'DevOps & CI/CD', location: 'Construction Site', createdAt: new Date() },
            { id: randomUUID(), name: 'Charlie Compiler', description: 'Rust enthusiast', createdAt: new Date() },
        );
    }

    findAll(minNameLength?: number, location?: string): Profile[] {
        let results = this.profiles;

        // TEACHING NOTES:
        // - Simple filtering logic.
        // - In a real app, this would be a DB query builder.

        if (location) {
            results = results.filter(p => p.location?.toLowerCase().includes(location.toLowerCase()));
        }

        if (minNameLength) {
            results = results.filter(p => p.name.length >= minNameLength);
        }

        return results;
    }

    findOne(id: string): Profile {
        const profile = this.profiles.find(p => p.id === id);

        // TEACHING NOTES:
        // - Throwing HttpException directly bubbles up to the response.
        // - Using standard exceptions (NotFoundException) gives semantic 404 errors.
        if (!profile) {
            throw new NotFoundException(`Profile with ID ${id} not found`);
        }

        return profile;
    }

    create(createProfileDto: CreateProfileDto): Profile {
        const newProfile: Profile = {
            id: randomUUID(),
            ...createProfileDto,
            createdAt: new Date(),
        };
        this.profiles.push(newProfile);
        return newProfile;
    }

    update(id: string, updateProfileDto: UpdateProfileDto): Profile {
        // Re-use findOne to get 404 behavior for free
        const profile = this.findOne(id);

        // Update fields
        if (updateProfileDto.name) profile.name = updateProfileDto.name;
        if (updateProfileDto.description) profile.description = updateProfileDto.description;
        if (updateProfileDto.location) profile.location = updateProfileDto.location;

        return profile;
    }

    remove(id: string): void {
        const index = this.profiles.findIndex(p => p.id === id);
        if (index === -1) {
            // TEACHING NOTES:
            // - Demonstrate throwing an error that isn't an HttpException (e.g., generic Error)
            // - The controller or a filter will have to handle this if we don't use NotFoundException.
            // - For consistency in this demo, we'll keep using NotFoundException, 
            // - BUT if you strictly want to show the "Translate Error" pattern, 
            // - we could throw `new Error('Profile not found')` and catch it in Controller.
            // - Let's stick to the prompt's request: "Include one example showing service throws generic Error..."
            throw new Error(`Profile with ID ${id} not found (Generic Error for Demo)`);
        }

        this.profiles.splice(index, 1);
    }
}
