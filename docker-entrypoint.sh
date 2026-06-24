#!/bin/sh
set -e

if [ "$NODE_ENV" = "development" ]; then
  echo "Starting in development mode (nodemon)"
  exec npm run dev
else
  echo "Starting in production mode (node)"
  exec node src/app.js
fi
