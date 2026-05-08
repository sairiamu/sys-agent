FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

RUN addgroup --system appgroup \ 
    && adduser --system --ingroup appgroup appuser USER appuser

# RUN addgroup --system appgroup && adduser --system --ingroup appgroup appuser

COPY . .

EXPOSE 3000

CMD [ "npm", "start" ]

HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 CMD [ "executable" ]

