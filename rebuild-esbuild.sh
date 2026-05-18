#!/bin/bash
export PATH="/Users/fengrenfan/.nvm/versions/node/v18.20.8/bin:$PATH"
cd /Users/fengrenfan/feng_pro/cosmetics-shop/admin/node_modules/vite/node_modules/esbuild
rm -f bin/esbuild
node install.js
file bin/esbuild
