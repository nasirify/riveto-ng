FROM docker.arvancloud.ir/node:lts-alpine AS builder

WORKDIR /app

# to leverage Docker's caching mechanism
COPY package.json package-lock.json ./

RUN npm config set registry https://package-mirror.liara.ir/repository/npm/ --global
RUN --mount=type=cache,target=/root/.npm npm ci --verbose

COPY . .
RUN npm run build

FROM docker.arvancloud.ir/node:lts-alpine

RUN apk --no-cache add curl gettext

COPY --from=builder /app/dist/riveto-ng/ ./

CMD node server/server.mjs
