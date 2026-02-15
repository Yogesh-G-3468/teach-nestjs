#!/bin/bash

echo "Creating a new profile..."
curl -X POST http://localhost:3000/profiles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "David Docker",
    "description": "Container expert",
    "location": "Wharf"
  }'

echo -e "\n\nTesting Validation (Should Fail)..."
curl -X POST http://localhost:3000/profiles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "No",
    "description": "Name too short"
  }'
echo -e "\n"
