#!/bin/bash

# Usage: ./scripts/put.sh <uuid>

if [ -z "$1" ]; then
  echo "Usage: $0 <uuid>"
  exit 1
fi

echo "Updating profile $1..."

curl -X PUT http://localhost:3000/profiles/$1 \
  -H "Content-Type: application/json" \
  -d '{
    "location": "Cloud City",
    "description": "Promoted to Cloud Architect"
  }'
echo -e "\n"
