FROM node:22-alpine

WORKDIR /app

# Copy the entire monorepo
COPY . .

# Install all workspace dependencies
RUN npm install

# Switch to the service
WORKDIR /app/services/todo-service

EXPOSE 5002

CMD ["npm", "run", "dev"]