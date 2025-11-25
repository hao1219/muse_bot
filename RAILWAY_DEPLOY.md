# Railway 部署指南

## 📦 準備工作

已經為你準備好以下文件：
- ✅ `Dockerfile` - Docker 容器配置
- ✅ `.dockerignore` - Docker 忽略文件
- ✅ `railway.toml` - Railway 部署配置

## 🚀 部署步驟

### 1. 推送代碼到 GitHub

```bash
# 如果還沒有初始化 git
git init
git add .
git commit -m "準備部署到 Railway"

# 將代碼推送到你的 repo
git remote add origin https://github.com/hao1219/muse_bot.git
git branch -M main
git push -u origin main
```

### 2. 在 Railway 創建項目

1. 前往 [Railway.app](https://railway.app)
2. 點擊 "New Project"
3. 選擇 "Deploy from GitHub repo"
4. 選擇你的 `muse_bot` repository

### 3. 配置環境變量

在 Railway 專案設置中，添加以下環境變量：

```
DISCORD_TOKEN=你的Discord機器人Token
APPLICATION_ID=你的Application ID
```

**重要：** 不要將 `.env` 文件推送到 GitHub！

### 4. 配置 Volume（持久化存儲）

這是**關鍵步驟**，用於保存用戶資料：

1. 在 Railway 項目中，進入你的服務設置
2. 點擊 "Variables" 標籤
3. 點擊 "Volume" 或 "Storage"
4. 創建一個新的 Volume：
   - **Mount Path:** `/app/data`
   - **Name:** `discord-bot-data`（可自定義）

這樣你的 `data/storage.json` 就會被持久化保存。

### 5. 部署

Railway 會自動檢測到 Dockerfile 並開始構建和部署。

查看部署日誌：
- 在 Railway dashboard 點擊你的服務
- 查看 "Deployments" 標籤
- 點擊最新的部署查看日誌

## 🔧 本地測試 Docker

在部署前，可以先在本地測試 Docker 配置：

```bash
# 構建 Docker 映像
docker build -t discord-bot .

# 運行容器（測試用）
docker run -d \
  --name discord-bot \
  -v $(pwd)/data:/app/data \
  -e DISCORD_TOKEN=你的Token \
  -e APPLICATION_ID=你的ID \
  discord-bot

# 查看日誌
docker logs -f discord-bot

# 停止和刪除容器
docker stop discord-bot
docker rm discord-bot
```

## 📝 注意事項

### Volume 持久化
- Railway 的 Volume 會在容器重啟時保留數據
- 確保 Volume mount path 設置為 `/app/data`
- 不要將 `data/` 目錄的內容提交到 git

### 環境變量
- 敏感信息（Token）必須在 Railway 設置中配置
- 不要在代碼中硬編碼 Token

### 重新部署
- 每次 push 到 GitHub，Railway 會自動重新部署
- 可以在 Railway dashboard 手動觸發部署

### 查看運行狀態
```bash
# 如果需要在容器中執行命令（Railway CLI）
railway run bash
```

## 🐛 常見問題

### 機器人離線
- 檢查 Railway 日誌是否有錯誤
- 確認環境變量是否正確設置
- 檢查 Discord Token 是否有效

### 數據丟失
- 確認 Volume 已正確配置
- 檢查 mount path 是否為 `/app/data`

### 部署失敗
- 查看 Railway 構建日誌
- 確認 Dockerfile 語法正確
- 檢查依賴是否都在 package.json 中

## 📚 相關連結

- [Railway 文檔](https://docs.railway.app)
- [Railway Volume 指南](https://docs.railway.app/reference/volumes)
- [Discord.js 文檔](https://discord.js.org)

## ✅ 檢查清單

部署前確認：
- [ ] 代碼已推送到 GitHub
- [ ] Railway 項目已創建
- [ ] 環境變量已設置（DISCORD_TOKEN, APPLICATION_ID）
- [ ] Volume 已配置（mount path: /app/data）
- [ ] 本地 Docker 測試通過（可選）
- [ ] 確認 .env 文件在 .gitignore 中

部署後確認：
- [ ] 機器人在 Discord 上線
- [ ] 指令可以正常使用
- [ ] 數據有持久化（重啟後數據不丟失）
