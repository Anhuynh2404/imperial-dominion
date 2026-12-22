# Kiến trúc & Quy ước Team — Imperial Dominion

## 1. Phân tách trách nhiệm Monorepo

| Package | Tên workspace | Trách nhiệm chính |
| :--- | :--- | :--- |
| `packages/game-core` | `@imperial/core` | Single Source of Truth cho hằng số kinh tế v2, TypeScript types/enums và Combat Engine thuần túy (không phụ thuộc DB/HTTP/React). |
| `apps/api` | `@imperial/api` | Backend authoritative chạy NestJS + Prisma (PostgreSQL 16) + BullMQ/Redis (tick kinh tế 1 giờ, hàng đợi hành quân) + Socket.io (trạng thái real-time). |
| `apps/web` | `@imperial/web` | Frontend Next.js App Router chia theo feature slice (`map1-territory`, `map2-combat`, `map3-court`). |

## 2. Nguyên tắc phát triển Game Core

1. **Pure & Deterministic**: Mọi logic trong `packages/game-core` phải là hàm thuần túy để dùng chung được ở cả Server (authoritative validation) và Client (combat preview / dự báo tài nguyên).
2. **Không hardcode hằng số ở `web` hay `api`**: Mọi chỉ số cân bằng (thuế, sản lượng lúa, tỉ giá Đá quý, trần địa hình ±20%, tỉ lệ hao hụt) phải import từ `@imperial/core`.
3. **Test trước khi merge**: Mọi thay đổi trong `@imperial/core` bắt buộc đi kèm unit test và pass `pnpm test:core`.

## 3. Ranh giới Module

- **Map 1 (Lãnh thổ)**: `apps/web/src/features/map1-territory` ↔ `apps/api/src/modules/territory`
- **Map 2 (Giao đấu)**: `apps/web/src/features/map2-combat` ↔ `apps/api/src/modules/combat`
- **Map 3 (Triều đình & Phe phái)**: `apps/web/src/features/map3-court` ↔ `apps/api/src/modules/court` & `apps/api/src/modules/faction`
