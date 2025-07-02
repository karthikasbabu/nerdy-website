#!/bin/bash

# Set variables
IMAGE_NAME="nerdy-web"
IMAGE_TAG="latest"
DOCKERFILE_PATH="/NI/nerdy-website/Dockerfile"

# Pull the latest code
git pull origin develop

#stop the existing docker 
docker stop nerdy-web
docker rm nerdy-web
 
# Build the Docker image
echo "Building Docker image..."
docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" -f "${DOCKERFILE_PATH}" /NI/nerdy-website

# Check if the build was successful
if [ $? -eq 0 ]; then
  echo "Docker image built successfully."
else
  echo "Docker image build failed."
  exit 1
fi

# Run the Docker container
echo "Running Docker container..."
docker run -d --name nerdy-web -p 80:3000 "${IMAGE_NAME}:${IMAGE_TAG}"

# Check if the container started successfully
if [ $? -eq 0 ]; then
  echo "Docker container started successfully."
else
  echo "Docker container start failed."
  exit 1
fi