# 📚 Dev Match Academy - API Reference / Cheat Sheet

Use this reference during your class to demonstrate each concept. It includes `curl` commands and expected outcomes.

## Base URL
`http://localhost:3000`

---

## 1. 🟢 GET /profiles (Retrieve All)

**Scenario**: Fetch all profiles, optionally filtering by location or name length.

### Basic Fetch
```bash
curl -X GET http://localhost:3000/profiles
```
**Expected**: `200 OK` with JSON array of profiles.

### Filter by Location (Query Param)
```bash
curl -X GET "http://localhost:3000/profiles?location=Wonderland"
```
**Expected**: `200 OK` with filtered list.

### Filter by Name Length (Query Param + Transformation)
Demonstrates `ParseIntPipe`: `"5"` becomes `5`.
```bash
curl -X GET "http://localhost:3000/profiles?minNameLength=5"
```
**Expected**: `200 OK`.

---

## 2. 🟢 GET /profiles/:id (Retrieve One)

**Scenario**: Fetch a specific profile by ID.

### Valid UUID
*(Replace `<UUID>` with an actual ID from the list above)*
```bash
curl -X GET http://localhost:3000/profiles/<UUID>
```
**Expected**: `200 OK` with single profile object.

### Invalid UUID (Validation Pipe Demo)
Demonstrates `ParseUUIDPipe`.
```bash
curl -X GET http://localhost:3000/profiles/not-a-uuid
```
**Expected**: `400 Bad Request`
```json
{
  "message": "Validation failed (uuid is expected)",
  "error": "Bad Request",
  "statusCode": 400
}
```

### Non-Existent ID (Exception Filter Demo)
Demonstrates `NotFoundException`.
```bash
curl -X GET http://localhost:3000/profiles/f47ac10b-58cc-4372-a567-0e02b2c3d479
```
**Expected**: `404 Not Found` (Custom JSON format)
```json
{
  "message": "Profile with ID ... not found",
  "statusCode": 404,
  "timestamp": "...",
  "path": "/profiles/..."
}
```

---

## 3. 🔵 POST /profiles (Create)

**Scenario**: Create a new profile with validation.

### Valid Creation
```bash
curl -X POST http://localhost:3000/profiles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sarah Scala",
    "description": "Functional programming wizard",
    "location": "The JVM"
  }'
```
**Expected**: `201 Created` with the new profile (including generated ID).

### Invalid Body (DTO Validation Demo)
Demonstrates `class-validator` rules (name too short).
```bash
curl -X POST http://localhost:3000/profiles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jo",
    "description": "Too short"
  }'
```
**Expected**: `400 Bad Request` with validation errors.
```json
{
  "message": [
    "name must be longer than or equal to 3 characters"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### Stripping Extra Fields (Whitelist Demo)
Demonstrates global pipe `whitelist: true`.
```bash
curl -X POST http://localhost:3000/profiles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Hacker Harry",
    "description": "I try to inject fields",
    "isAdmin": true
  }'
```
**Expected**: `201 Created`. The `isAdmin` field will be **silently removed** from the backend object.

---

## 4. 🟠 PUT /profiles/:id (Update)

**Scenario**: Partially update a profile.

### Valid Update
*(Replace `<UUID>` with actual ID)*
```bash
curl -X PUT http://localhost:3000/profiles/<UUID> \
  -H "Content-Type: application/json" \
  -d '{
    "location": "Remote",
    "description": "Updated description"
  }'
```
**Expected**: `200 OK` with updated profile.

### Invalid Update Data
```bash
curl -X PUT http://localhost:3000/profiles/<UUID> \
  -H "Content-Type: application/json" \
  -d '{
    "name": "X"
  }'
```
**Expected**: `400 Bad Request` (Name too short).

---

## 5. 🔴 DELETE /profiles/:id (Delete)

**Scenario**: Delete a profile, protected by a custom Guard.

### Missing Admin Header (Guard Demo)
```bash
curl -X DELETE http://localhost:3000/profiles/<UUID>
```
**Expected**: `403 Forbidden`
```json
{
  "message": "You must be an admin to delete profiles!",
  "error": "Forbidden",
  "statusCode": 403
}
```

### With Admin Header (Success)
```bash
curl -X DELETE http://localhost:3000/profiles/<UUID> \
  -H "x-admin: true"
```
**Expected**: `204 No Content` (Empty response body).

---

## Useful Shell Alias
For quicker testing in terminal:
```bash
alias api="curl -H 'Content-Type: application/json'"
# Usage: api http://localhost:3000/profiles
```
