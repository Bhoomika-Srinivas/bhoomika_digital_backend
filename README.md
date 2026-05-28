# Bhoomika Digitals — Backend

AWS SAM-based backend for **Bhoomika Digitals**, a branding and printing services platform offering B2C and B2B services including flex printing, signage, hoardings, vehicle branding, wallpapers, promotional banners, and more.

---

## What This Platform Is

Bhoomika Digitals is an online printing and branding services platform — similar to GotPrint or Printo — with three core service flows:

- **Standard Orders** — customers pick a product, configure specs (size, material, quantity), get instant pricing, and checkout
- **Custom Orders** — customers upload their own artwork, configure specs, and order
- **Design + Print** — customers request a design service; Bhoomika designs it, customer approves, then it goes to print

The platform serves both **B2C** (individuals, small businesses) and **B2B** (corporates, bulk orders, contract pricing).

---

## Architecture

Hybrid static + dynamic delivery system optimized for a media-heavy platform:

**Static (CDN-first):**
- Portfolio, gallery, homepage, product showcases → pre-generated static JSON pushed to S3/CloudFront
- Frontend consumes CDN data directly — no backend hit on render
- On every admin upload: generate WebP variants → store metadata in MongoDB → push updated JSON to CDN → invalidate cache

**Dynamic (Backend API):**
- Orders, quotations, auth, admin uploads, design service requests, B2B account management

---

## Tech Stack

| Layer | Technology |
|---|---|
| API | AWS AppSync (GraphQL) |
| Compute | AWS Lambda (Node.js) |
| Database | MongoDB Atlas |
| Auth | AWS Cognito |
| Media Storage | AWS S3 |
| CDN | AWS CloudFront |
| Events | AWS EventBridge |
| IaC | AWS SAM |

---

## Project Structure

```
src/
  core-modules/       # Platform infrastructure modules
    tenant-management/
    user-management/
    audit-log/
    notification-management/
    storage-management/
    form-management/
    workflow-management/
    settings-management/
  app-modules/        # Bhoomika business modules (to be built)
  layers/
    common/nodejs/    # Shared Lambda layer (middleware, db, utils, email)
    packages/         # npm dependencies layer (mongoose, AWS SDK v3)

stacks/
  infrastructure.yaml # Shared AWS resources
  core/               # Per core-module SAM fragments
  app/                # Per app-module SAM fragments (to be created)

docs/                 # Architecture docs and agent skill definitions
tests/                # Unit and integration tests
scripts/              # Build and validation scripts
```

---

## Key Conventions

- Store S3 asset **keys** in MongoDB, not full URLs (e.g. `portfolio/signage/led1.webp`)
- Permission format: `module:resource:action` (e.g. `order:order:create`). Wildcards supported: `order:*:*`
- Every handler: `resolveTenant` → `requirePermission` → `validate` → repo ops → `publishEvent`
- `template.yaml` is generated — edit `stacks/*.yaml` and `app-config.yaml` instead
- `src/appsync/schema/schema.graphql` is generated — edit per-module `graphql/*.graphql` files instead

---

## Getting Started

```bash
npm install
npm run build                    # merge GraphQL + compose template + sam build
sam deploy --config-env default  # deploy dev
sam deploy --config-env prod     # deploy prod
```

---

## NPM Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Merge GraphQL → compose template → validate → `sam build` |
| `npm run merge-graphql` | Merge all module `.graphql` files into `src/appsync/schema/schema.graphql` |
| `npm run compose-template` | Compose `template.yaml` from `app-config.yaml` + `stacks/` |
| `npm test` | Run all Jest unit tests |
| `npm run test:unit` | Unit tests only |
| `npm run test:integration` | Integration tests only |

---

## Adding a Module

```bash
bash scripts/generate-module.sh --type app --name <module-name>
```

Then implement `functions/handler.js`, `schemas/`, `graphql/`, and add to `app-config.yaml`. Run `npm run build`.

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `STAGE` | `dev` / `staging` / `prod` |
| `PROJECT_NAME` | Project identifier |
| `EVENT_BUS_NAME` | EventBridge custom bus name |
| `MONGODB_SSM_PARAM_NAME` | SSM path for MongoDB URI |
| `AWS_SAM_LOCAL` | Set `TRUE` for local dev; uses `MONGODB_URI` directly |
| `RATE_LIMIT_TABLE` | DynamoDB table name for rate limiting (omit for in-memory fallback) |
| `RATE_LIMIT_PER_MINUTE` | Max requests/minute per user (default: 60) |
| `RATE_LIMIT_PER_HOUR` | Max requests/hour per user (default: 1000) |

---

## Common Layer Utilities

| Utility | Path | Purpose |
|---------|------|---------|
| `tenant-resolver` | `middleware/tenant-resolver` | `resolveTenant(event)` → ctx with tenant_id, user_id, roles, permissions |
| `auth-guard` | `middleware/auth-guard` | `requirePermission(ctx, 'module:resource:action')` |
| `input-validator` | `middleware/input-validator` | `validate(joiSchema, data)` |
| `with-connection` | `middleware/with-connection` | MongoDB connection wrapper |
| `rate-limiter` | `middleware/rate-limiter` | DynamoDB-backed per-user rate limiting |
| `sanitizer` | `middleware/sanitizer` | XSS prevention — `sanitizePlainText`, `sanitizeRichText`, `sanitizeObject` |
| `file-validator` | `utils/file-validator` | Validates uploads by magic bytes, not extension |
| `event-publisher` | `utils/event-publisher` | `publishEvent(source, eventType, payload)` |
| `mongo-repository` | `db/mongo-repository` | `MongoRepository({ model, primaryKey })` |
