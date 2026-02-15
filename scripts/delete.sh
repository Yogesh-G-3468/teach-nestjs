#!/bin/bash

# Usage: ./scripts/delete.sh <uuid>

if [ -z "$1" ]; then
  echo "Usage: $0 <uuid>"
  exit 1
fi

echo "Attempting delete WITHOUT admin header (Should Fail)..."
curl -X DELETE http://localhost:3000/profiles/$1 -v

echo -e "\n\nAttempting delete WITH admin header..."
curl -X DELETE http://localhost:3000/profiles/$1 \
  -H "x-admin: true" -v

echo -e "\n"
