FROM node:20-alpine

WORKDIR /app

# Install dependencies first so Docker can cache this layer
#COPY package*.json ./
copy . .
RUN npm install

#COPY server.js .
#COPY public ./public

# Todos are stored here; mount a volume to keep data between runs
#ENV DATA_DIR=/data
#ENV PORT=3000
#VOLUME /data

#EXPOSE 3000

CMD ["node", "server.js"]
