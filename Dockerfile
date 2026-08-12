FROM node:lts-alpine AS builder

WORKDIR /app

# to leverage Docker's caching mechanism
COPY package.json package-lock.json ./

RUN --mount=type=cache,target=/root/.npm npm ci

COPY . .
RUN npm run build

FROM node:lts-alpine

COPY --from=builder /app/dist/riveto-ng/ ./

CMD node server/server.mjs