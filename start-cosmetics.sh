#!/bin/bash
# 使用nvm指定Node版本
NVM_NODE18="/Users/fengrenfan/.nvm/versions/node/v18.20.8/bin"
NVM_NODE20="/Users/fengrenfan/.nvm/versions/node/v20.20.2/bin"
PATH="$NVM_NODE18:$NVM_NODE20:$PATH"
PROJ=/Users/fengrenfan/feng_pro/cosmetics-shop

# Kill any existing processes on these ports
lsof -ti:3000 | xargs kill -9 2>/dev/null
lsof -ti:3001 | xargs kill -9 2>/dev/null
lsof -ti:5174 | xargs kill -9 2>/dev/null
lsof -ti:5173 | xargs kill -9 2>/dev/null
sleep 1

# mock-server (port 3000) - Node 18
cd $PROJ/mock-server && $NVM_NODE18/node server.js > /tmp/cosmetics-mock.log 2>&1 &
echo "mock-server started (PID: $!)"

# server backend (NestJS, port 3001) - Node 20 (需要预编译)
cd $PROJ/server && $NVM_NODE20/node dist/main.js > /tmp/cosmetics-server.log 2>&1 &
echo "server started (PID: $!)"

# admin frontend (port 5174) - 直接调用vite
cd $PROJ/admin && $NVM_NODE18/node node_modules/.bin/vite --port 5174 > /tmp/cosmetics-admin.log 2>&1 &
echo "admin started (PID: $!)"

# miniapp H5 (port 5173) - 直接调用vite
cd $PROJ/miniapp && $NVM_NODE18/node node_modules/.bin/vite --port 5173 > /tmp/cosmetics-miniapp.log 2>&1 &
echo "miniapp started (PID: $!)"

echo "All services launched."
echo "Log files: /tmp/cosmetics-mock.log, /tmp/cosmetics-server.log, /tmp/cosmetics-admin.log, /tmp/cosmetics-miniapp.log"
