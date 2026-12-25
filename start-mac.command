#!/bin/bash
cd "$(dirname "$0")"
if command -v node >/dev/null; then node server.js; else echo "Node.js is not installed. Opening the prototype without a server."; open index.html; fi
