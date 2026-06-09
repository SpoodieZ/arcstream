# ArcStream — USDC Salary Streaming on Arc Testnet

Stream USDC in real-time. Lock funds once, stream every second, withdraw anytime.

---

## Deploy trong 10 phút

### Bước 1 — Chuẩn bị

```bash
# Clone/copy project, vào thư mục root
cd salary-stream

# Cài dependencies contracts
npm install

# Copy file env
cp .env.example .env
```

Mở `.env`, điền private key ví của bạn (ví test, không dùng ví chính):
```
PRIVATE_KEY=0xabc123...
```

> Ví cần có USDC testnet để trả gas. Lấy tại: https://faucet.circle.com

### Bước 2 — Deploy smart contract

```bash
npm run deploy
```

Output sẽ có dạng:
```
SalaryStream deployed to: 0xABCDEF...

Add this to your frontend .env.local:
NEXT_PUBLIC_STREAM_CONTRACT_ADDRESS=0xABCDEF...
```

Copy địa chỉ contract đó.

### Bước 3 — Setup frontend

```bash
cd frontend
npm install

# Tạo file env
cp .env.example .env.local
```

Mở `frontend/.env.local`, paste địa chỉ contract vừa deploy:
```
NEXT_PUBLIC_STREAM_CONTRACT_ADDRESS=0xABCDEF...
```

### Bước 4 — Chạy local

```bash
npm run dev
```

Mở http://localhost:3000

### Bước 5 — Deploy lên Vercel (miễn phí, không cần server)

```bash
# Cài Vercel CLI
npm i -g vercel

# Deploy từ thư mục frontend/
cd frontend
vercel

# Thêm env variable trên Vercel dashboard:
# NEXT_PUBLIC_STREAM_CONTRACT_ADDRESS = 0xABCDEF...
```

Hoặc: kết nối GitHub repo với Vercel tại vercel.com → tự động deploy mỗi khi push code.

---

## Cấu trúc project

```
salary-stream/
├── contracts/
│   └── SalaryStream.sol      # Smart contract chính
├── scripts/
│   └── deploy.js             # Script deploy
├── hardhat.config.js
├── package.json
└── frontend/
    ├── app/
    │   ├── page.tsx           # Landing page + hướng dẫn
    │   ├── create/page.tsx    # Tạo stream mới
    │   └── dashboard/page.tsx # Xem tất cả streams
    ├── components/
    │   ├── Header.tsx
    │   ├── StreamCard.tsx     # Card hiển thị stream + live balance
    │   └── WalletProvider.tsx
    ├── hooks/
    │   └── useStream.ts       # Wagmi hooks
    └── lib/
        ├── abi.ts             # Contract ABI
        ├── constants.ts       # Addresses, config
        ├── format.ts          # Format utilities
        └── wagmi.ts           # Chain config
```

---

## Arc Testnet Info

| | |
|---|---|
| Network | Arc Testnet |
| Chain ID | 5042002 |
| RPC | https://rpc.testnet.arc.network |
| Explorer | https://testnet.arcscan.app |
| USDC | 0x3600000000000000000000000000000000000000 |
| Faucet | https://faucet.circle.com |
