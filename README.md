# Dev Match Academy - NestJS Teaching Repo

A simple implementation of a "Developer Dating" REST API to demonstrate core NestJS concepts.

## 🎓 Teaching Flow

Follow this sequence to teach the concepts effectively.

### 1. Setup & Bootstrap
**Goal**: Get the app running and explain the entry point.
- Check `src/main.ts`: Explain `NestFactory.create()` and `bootstrap()`.
- Run: `npm install` && `npm run start:dev`
- Visit: `http://localhost:3000/profiles` (returns empty or seed data).

### 2. Modules
**Goal**: Explain architectural building blocks.
- Open `src/app.module.ts`: Root module.
- Open `src/profiles/profiles.module.ts`: Feature module.
- Explain `imports`, `controllers`, `providers`.

### 3. Controllers & Routes
**Goal**: Handle HTTP requests.
- Open `src/profiles/profiles.controller.ts`.
- Explain decorators: `@Controller`, `@Get`, `@Post`.
- **Demo**: `GET /profiles` using browser or Postman.

### 4. Services & DI
**Goal**: Separation of concerns.
- Open `src/profiles/profiles.service.ts`.
- Explain `@Injectable` and constructor injection in `ProfilesController`.
- **Concept**: In-memory `profiles` array acting as a DB.

### 5. Validation & DTOs
**Goal**: Ensure data integrity.
- Open `src/profiles/dto/create-profile.dto.ts`.
- Explain `class-validator` decorators.
- **Demo**: Run `npm run demo:post`.
  - Observe the success case.
  - Observe the 400 Bad Request for short name.

### 6. Pipes (Transformation)
**Goal**: Transform input data.
- Open `src/profiles/profiles.controller.ts`.
- **Demo**: `GET /profiles/:id` with an invalid UUID (e.g., `abc`).
- Result: 400 Bad Request from `ParseUUIDPipe`.
- **Demo**: `GET /profiles?minNameLength=5`. `ParseIntPipe` converts string "5" to number 5.

### 7. Exceptions & Filters
**Goal**: Consistent error handling.
- **Scenario**: `GET /profiles/random-id`. Service throws `NotFoundException`.
- **Deep Dive**:
  - Open `src/common/filters/http-exception.filter.ts`.
  - Explain how we format the JSON response (timestamp, path).
  - Check `main.ts` where it's applied globally.

### 8. Guards
**Goal**: Authorization.
- Open `src/profiles/guards/admin-delete.guard.ts`.
- Explain `CanActivate` and `context.switchToHttp()`.
- **Demo**: Run `npm run demo:delete <uuid>`.
  - Without `x-admin: true`: 403 Forbidden.
  - With header: 204 No Content.

## 🚀 Commands

### Start Server
```bash
npm run start:dev
```

### Demo Scripts (Git Bash / Linux / Mac)
To run these, you need a running server.

**Create a Profile:**
```bash
npm run demo:post
```

**Update a Profile:**
```bash
# Copy an ID from the GET output first
npm run demo:put <UUID>
```

**Delete a Profile:**
```bash
npm run demo:delete <UUID>
```

## 🛠 Project Structure
```
src/
├── common/
│   └── filters/       # Global exception filters
├── profiles/
│   ├── dto/           # Data Transfer Objects
│   ├── guards/        # Route guards
│   ├── profiles.x.ts  # Module, Service, Controller
└── main.ts            # Entry point
```
