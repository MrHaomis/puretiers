#!/bin/bash
# Double-click this file to start the PureTiers website locally.
# Hardcoded to your project's folder, regardless of where this .command
# file itself is sitting (Desktop, Downloads, wherever).

PROJECT_DIR="/Users/hans/Downloads/puretiers-nextjs"

cd "$PROJECT_DIR" || {
  echo "Could not find the project folder at: $PROJECT_DIR"
  echo "If you moved it, edit the PROJECT_DIR line at the top of this file."
  read -p "Press Enter to close..."
  exit 1
}

echo "Starting PureTiers from: $PROJECT_DIR"
echo ""
npm run dev

# Keep the window open if npm exits/crashes, so any error is readable.
read -p "Press Enter to close..."
