# Discord Boy Bot

Discord 經濟系統與飲品商店機器人。支援工作賺錢、商店購買、成就身份組與彩虹稱號輪換。

## 需求

- Node.js 18+
- Discord Bot Token（`.env` 中設定 `DISCORD_TOKEN`）
- Application ID（註冊 Slash 指令用）
- 若要於特定伺服器測試，提供 `GUILD_ID`
- 機器人需具備 `applications.commands`、`Manage Roles`、`Send Messages`、`Use Slash Commands` 權限，並啟用 `SERVER MEMBERS INTENT`

## 安裝

```bash
npm install
```

## 設定環境變數

建立 `.env`：

```bash
cp .env.example .env
```

填入：

```
DISCORD_TOKEN=你的新 token
APPLICATION_ID=你的應用程式 ID
# GUILD_ID=（選填）測試伺服器 ID
```

> Token 請在 Discord Developer Portal 重新產生並妥善保管。

## 註冊 Slash 指令

```bash
npm run register
```

- 若設定 `GUILD_ID`，指令會立即註冊到該伺服器
- 未設定則註冊為全域指令（可能需要等待最多一小時）

## 啟動 Bot

```bash
npm start
```

## 功能總覽

- `/work` 加上工作選項，或使用 `/端盤子` 等別名直接執行五種工作（帶冷卻與金幣獎勵）
- `/shop` 顯示所有飲品與金額
- `/buy <商品>` 扣款購買並累積次數，達成指定次數會自動發放角色
- `/balance` / `/錢包` 查餘額
- `/profile` / `/個人資料` 查購買次數、成就、餘額
- `/cooldown` 查看所有工作的剩餘冷卻
- 「秘制特調」購買 100 次自動授予「彩虹嘔吐物🌈」稱號並啟動彩虹顏色輪換
- 「水桃粉果⋆˚ 𝜗𝜚˚⋆🍑」購買 100 次授予同名身份組

## 資料儲存

- 使用 `data/storage.json` 保存使用者餘額、購買次數、冷卻與伺服器角色資訊
- 可自行備份或改寫為其他資料庫

