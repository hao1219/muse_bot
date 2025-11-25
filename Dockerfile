# 使用官方 Node.js 18 作為基礎映像
FROM node:18-alpine

# 設置工作目錄
WORKDIR /app

# 複製 package.json 和 package-lock.json
COPY package*.json ./

# 安裝依賴
RUN npm ci --only=production

# 複製應用程式代碼
COPY src ./src

# 創建 data 目錄（用於掛載 volume）
RUN mkdir -p /app/data

# 設置環境變量
ENV NODE_ENV=production

# 啟動應用
CMD ["npm", "start"]
