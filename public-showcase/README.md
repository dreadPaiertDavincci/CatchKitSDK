<div align="center">
  <img src="./assets/catchkit-logo.png" alt="CatchKit Logo" width="120" />
  <h1>CatchKit</h1>
  <p><strong>Smart Exception Management & Local-First Error Analysis Platform</strong></p>
  <p>
    Centralized Exception Definitions • Automatic Capture • Privacy Redaction • Local Dashboard & CLI
  </p>
</div>

---

## Why CatchKit?

Developers often scatter `throw new Error("...")` across files with inconsistent messages, missing error codes, and no clear visibility into recurring issues.

**CatchKit** solves this in one cohesive developer toolkit:
1. **Centralized Exception Registry** — Define your application's error catalog in one place (`defineGroup`) with codes, severity levels, and HTTP statuses.
2. **Clean Contracts (`ensure`) & Safe Handling (`trySync` / `tryAsync`)** — Replace repetitive `if/throw` and `try/catch` boilerplate with readable one-liners.
3. **Zero-Config Automatic Capture** — Plug into **Node.js**, **Browser**, **Express**, or **NestJS** with automatic stack trace parsing and built-in privacy redaction (`password`, `token`, `.env`, custom keys).
4. **Local-First Dashboard & CLI** — Inspect grouped issues, 24h error timelines, severity distributions, stack traces, and your synced Exception Registry locally on your machine.

---

## Architecture

```mermaid
flowchart LR
    App["Your App (Node / Browser / NestJS / Express)"] --> SDK["@catchkit/sdk"]
    SDK -->|"HTTP POST /api/v1"| Server["CatchKit Local Server (NestJS)"]
    Server --> DB[("SQLite via Prisma")]
    DB --> UI["CatchKit Dashboard (Next.js + Recharts)"]
```

---

## Quick Start

### 1. Start CatchKit Locally
```bash
catchkit start
catchkit open
```

### 2. Use in Your Application
```ts
import { CatchKit } from '@catchkit/sdk';
import { nodeIntegration } from '@catchkit/integration-node';

// Zero-config initialization
CatchKit.init({ environment: 'development', release: '1.0.0' });
nodeIntegration.install();

// Centralized exception definitions
const OrderErrors = CatchKit.defineGroup('orders', {
  NOT_FOUND: {
    code: 'ORD_001',
    message: 'Order not found',
    severity: 'HIGH',
    httpStatus: 404,
  },
});

await CatchKit.syncRegistry();

// Clean contract validation
CatchKit.ensure.defined(order, OrderErrors.NOT_FOUND, {
  context: { orderId: 'ORD-77' },
});
```

---

## CLI Commands

| Command | Description |
|---|---|
| `catchkit start` | Start Local Server (`4318`) & Dashboard (`4319`) |
| `catchkit stop` | Stop running CatchKit processes |
| `catchkit status` | Check server & dashboard status |
| `catchkit open` | Open Dashboard in your default browser |
| `catchkit doctor` | Verify Node.js, builds, SQLite DB, and server health |
| `catchkit reset` | Reset the local SQLite database |
| `catchkit help` | Show all commands and flags |

---

## Project Links
- [Roadmap](./ROADMAP.md)
- [Changelog](./CHANGELOG.md)
