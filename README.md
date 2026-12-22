# Imperial Dominion

Game chiến thuật quản lý lãnh thổ (Map 1) – giao đấu đội hình (Map 2) – triều đình thời gian thực (Map 3), xây dựng trên kiến trúc Monorepo (`pnpm workspace`).

## Yêu cầu môi trường

- **Node.js**: LTS (`>= 20.x`)
- **pnpm**: `>= 9.x` (`npm install -g pnpm`)
- **Docker & Docker Compose**: Dùng để chạy PostgreSQL 16 và Redis 7 cục bộ

## Hướng dẫn khởi chạy trong 3 bước

```bash
# Bước 1: Cài đặt toàn bộ dependencies trong Monorepo
pnpm install

# Bước 2: Khởi động PostgreSQL 16 & Redis 7 bằng Docker, đồng thời tạo file env cho API
pnpm db:up && cp apps/api/.env.example apps/api/.env

# Bước 3: Chạy song song Frontend (Next.js :3000) và Backend (NestJS :4000)
pnpm dev:all
```

> **Windows PowerShell (Bước 2):**
> ```powershell
> pnpm db:up; Copy-Item apps/api/.env.example apps/api/.env
> ```

### Các lệnh thường dùng

| Lệnh | Mô tả |
| :--- | :--- |
| `pnpm db:up` | Khởi động PostgreSQL 16 & Redis 7 |
| `pnpm db:down` | Dừng container database & cache |
| `pnpm dev:web` | Chạy riêng Frontend (`http://localhost:3000`) |
| `pnpm dev:api` | Chạy riêng Backend (`http://localhost:4000`) |
| `pnpm dev:all` | Build `@imperial/core` và chạy đồng thời `web` + `api` |
| `pnpm build` | Build toàn bộ Monorepo theo thứ tự phụ thuộc |
| `pnpm test:core` | Chạy bộ unit test cho `@imperial/core` |

## Cấu trúc Monorepo

```text
imperial-dominion/
├── apps/
│   ├── web/                # Frontend: Next.js (App Router) + TypeScript + Tailwind CSS
│   └── api/                # Backend: NestJS + TypeScript + Prisma + BullMQ + Socket.io
├── packages/
│   └── game-core/          # @imperial/core: Hằng số kinh tế, Types, Combat Engine thuần túy
├── docs/                   # Tài liệu kiến trúc & quy ước team
├── docker-compose.yml      # PostgreSQL 16 + Redis 7
├── pnpm-workspace.yaml
└── package.json
```

## Quy ước đặt tên nhánh Git

- `main`: Nhánh production ổn định, chỉ merge từ `develop` qua Pull Request đã review.
- `develop`: Nhánh tích hợp chung cho toàn team.
- `feat/map1-<ten-tinh-nang>`: Tính năng thuộc **Map 1 — Lãnh thổ & Kinh tế** (ví dụ: `feat/map1-tile-upgrade`).
- `feat/map2-<ten-tinh-nang>`: Tính năng thuộc **Map 2 — Giao đấu & Đội hình** (ví dụ: `feat/map2-vanguard-calc`).
- `feat/map3-<ten-tinh-nang>`: Tính năng thuộc **Map 3 — Triều đình & Phe phái** (ví dụ: `feat/map3-court-voting`).
- `fix/<mo-ta-ngan>`: Sửa lỗi chung hoặc hotfix.
