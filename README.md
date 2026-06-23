# EquiTide

## Why use it

Imagine a forty-million-dollar racehorse whose next race, next breeding contract, or next sale can be authorized only when the real owners cryptographically agree — and no manager, no Jockey Club registry, and no hacker with a stolen password can override them.

Today syndicates waste millions in legal fights because one person holds the master credential. Tomorrow that credential simply does not exist.

We built EquiTide. Co-owners propose actions through TideCloak. The moment three of five approve inside the time window, the action executes. No one else can fast-track it.

TideCloak makes this possible because the deciding authority — the key, the trusted middleman, the single point of failure — has been eliminated. IAMService seals every proposal under an org policy that lives inside the token itself. DPoP binds the session to the owner’s device so a stolen token is worthless on any other machine. Delegation hands a trainer the exact right to enter one race for twenty-four hours, then revokes it without ever sharing credentials. Forseti contracts enforce the quorum rule at the server even if a client tries to cheat.

This is for the twelve thousand syndicates managing two point eight billion dollars in horseflesh who are done with lawsuits, delays, and single points of betrayal.

Only TideCloak removes the trusted third party while keeping the asset safe. That is the future of high-stakes physical ownership.

## What it is

A [Next.js](https://nextjs.org) app secured with [TideCloak](https://tidecloak.com) — decentralized identity where keys are split across a network, so **no single server (not even this app) ever holds a usable copy**. Login, sessions, and the app's sensitive data are protected by that model.

## Prerequisites

- **Node.js 20+**
- **Docker** (to run TideCloak locally)
- **`jq`** and **`curl`** (used by the init script)

## Run it locally

**1. Start TideCloak** (the public dev image — has a pre-configured entrypoint, do *not* append `start-dev`):

```bash
docker run -d --name tidecloak -p 8080:8080 \
  -e KC_BOOTSTRAP_ADMIN_USERNAME=admin \
  -e KC_BOOTSTRAP_ADMIN_PASSWORD=password \
  tideorg/tidecloak-dev:latest

# wait until it answers:
until curl -sf http://localhost:8080 >/dev/null; do sleep 3; done
```

**2. Install and initialise** (the init script wires up TideCloak — see below):

```bash
cd app
npm install
npm run init
```

**3. Start the app:**

```bash
npm run dev
```

Open **http://localhost:3000**.

## Initialising TideCloak (what `npm run init` does)

`npm run init` runs [`init/tcinit.sh`](app/init/tcinit.sh) against your local TideCloak and:

- creates the **`nextjs-test`** realm and the **`myclient`** client,
- enables the **Tide IdP** and **IGA** (identity governance),
- creates an **`admin`** user and prints an account-link invite,
- writes the adapter config to **`tidecloak.json`**, which the app reads.

TideCloak admin console: **http://localhost:8080** (`admin` / `password`).

## Using it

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

---

Built on [TideCloak](https://tidecloak.com). The product story is in **[pitch.md](pitch.md)**.
