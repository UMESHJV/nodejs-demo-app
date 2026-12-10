
# Use Node.js as the base image
FROM node:24-alpine

# Set working directory inside container
WORKDIR /app

# Copy application files
COPY package*.json ./

# Copy remaining project files
COPY . .

# Document the application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
