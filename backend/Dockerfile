FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY prisma ./prisma/
RUN npx prisma generate

COPY dist ./dist/
COPY .env.example ./

EXPOSE 3000

CMD ["node", "dist/index.js"]