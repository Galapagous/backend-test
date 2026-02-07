# Nobzo — Backend

> Minimal, well-structured Node + TypeScript backend for Nobzo (MongoDB + JWT auth).

## Requirements

- Node.js v16+ (LTS) or newer
- npm

## Environment variables

Create a `.env` file (you can copy `.env.example`) and provide the following variables:

- `MONGODB_URI` — MongoDB connection string (example: `mongodb://localhost:27017/nobzo`)
- `JWT_SECRET` — secret key used to sign JWT tokens (choose a long, random value)
- `PORT` — port the server listens on (e.g. `3000`)

Example `.env`:

```
MONGODB_URI=mongodb://localhost:27017/nobzo
JWT_SECRET=supersecretstring_change_me
PORT=3000
```

## Setup

1. Install dependencies

```bash
npm install
```

2. Add environment variables (see above)

3. Run in development (hot reload via `nodemon` + `ts-node`)

```bash
npm run dev
```

4. Build and run production

```bash
npm run build
npm start
```

## Available scripts

- `npm run dev` — development server (nodemon + ts-node)
- `npm run build` — compile TypeScript to `dist`
- `npm start` — run compiled app from `dist`
- `npm run lint` — run ESLint
- `npm run format` — run Prettier

## Project structure

Top-level layout (important files/folders):

```
package.json
tsconfig.json
src/
  index.ts                     # app entry
  application/
    dto/                       # DTOs (PostDTO, UserDTO)
    user-cases/                # Use cases (auth, posts)
  domain/
    entities/                  # Domain entities (User, Post)
    repositories/              # Repository interfaces
    errors/                    # BaseError and domain errors
  infrastructure/
    config/database.ts         # MongoDB connection
    container/                 # IoC container and setup
    repositories/              # MongoDB repository implementations
  presentation/
    controller/                # Express controllers
    middleware/                # auth middleware, error handler
    routes/                    # Express routes
    validators/                # request validation (zod)
  shared/
    constants/                 # error messages, http status
    types/                     # shared TypeScript types
    utils/                     # helpers (token, slug, hashing)

```

Brief mapping:

- `application` contains the use-case / service layer.
- `domain` models business objects and repository contracts.
- `infrastructure` wires concrete implementations (Mongo repositories, DB config).
- `presentation` handles HTTP layer (controllers, routes, validators).
- `shared` holds reusable utilities, types and constants.
