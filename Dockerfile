FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production LOG_DIR=/app/logs
COPY --chown=node:node package.json ./
COPY --chown=node:node src/ ./src/
RUN mkdir -p /app/logs && chown node:node /app/logs
USER node
EXPOSE 8080
CMD ["node", "src/server.ts"]
