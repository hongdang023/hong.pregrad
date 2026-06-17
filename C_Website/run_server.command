#!/bin/bash
cd "$(dirname "$0")"
echo "=== KHỞI ĐỘNG SERVER CHO DỰ ÁN PREGRAD ==="

# Clean cache if requested
if [ "$1" == "--clean" ]; then
  echo "Đang dọn dẹp cache npm..."
  npm cache clean --force
  echo "Đang xóa thư mục node_modules cũ..."
  rm -rf node_modules package-lock.json
fi

echo "Đang cài đặt các thư viện (npm install)..."
npm install

if [ $? -ne 0 ]; then
  echo "Cài đặt thất bại. Đang tự động dọn dẹp cache và cài đặt lại..."
  npm cache clean --force
  rm -rf node_modules package-lock.json
  npm install
fi

echo "Đang khởi chạy server phát triển (Vite)..."
npm run dev
