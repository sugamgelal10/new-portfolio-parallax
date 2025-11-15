FROM node:lts-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4173
RUN npm run build
RUN npm install -g vite
CMD ["vite", "preview", "--host"]
