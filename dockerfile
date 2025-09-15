# Stage 1: Build Vue app
FROM node:18-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all source files
COPY . .

# Build the project
RUN npm run build

# Debug: list contents of build folder
# RUN ls -la /app/dist

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Copy built files from Stage 1 to Nginx's html folder
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
