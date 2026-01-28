FROM node:20-alpine

WORKDIR /app

# Install PM2 only (no ts-node needed)
RUN npm install -g pm2

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source
COPY . .

# Build TypeScript → JavaScript
RUN npm run build

EXPOSE 3000

CMD ["pm2-runtime", "ecosystem.config.js"]
