# Use Node.js base image
FROM node:18

# Set working directory
WORKDIR /app

# Copy all contract files
COPY . .

# Install dependencies
RUN npm install

# Default command runs the local Hardhat node
CMD ["npx", "hardhat", "node", "--hostname", "0.0.0.0"]
