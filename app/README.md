# EquiTide

## What it is
Decentralized governance platform for thoroughbred racehorse syndicates. Co-owners make quorum-enforced decisions without any central registry or manager holding master credentials.

## How to run
```bash
cd app
npm install
npm run dev
```

## Pages & features
- `/` — Branded Tide login
- `/home` — Syndicate portfolio dashboard
- `/propose` — Submit action sealed with Tide policy encryption + quorum
- `/vet-records` — Private medical notes using doEncrypt / doDecrypt
- `/delegate` — Scoped revocable authority (Doken-style)
- `/decisions` — View sealed actions awaiting quorum

## What's mocked vs real
- Real: TideCloak login, doEncrypt/doDecrypt on vet records and proposals
- Real: localStorage persistence across reloads for demo
- Mocked: Actual blockchain execution and full Forseti contract enforcement (declared)
- Mocked: Multi-user quorum signing UI (single-user demo flow)

All primary flows are 1-click from home and fully walkable by the runner.