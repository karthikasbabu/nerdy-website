#!/bin/bash

# Set variables
IMAGE_NAME="nerdy-app"
IMAGE_TAG="latest"
DOCKERFILE_PATH="./Dockerfile"

# Build the Docker image
echo "Building Docker image..."
docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" -f "${DOCKERFILE_PATH}" .

# Check if the build was successful
if [ $? -eq 0 ]; then
  echo "Docker image built successfully."
else
  echo "Docker image build failed."
  exit 1
fi

# Optional: Run the Docker container
echo "Running Docker container..."
docker run -d -p 80:3000 "${IMAGE_NAME}:${IMAGE_TAG}"

# Check if the container started successfully
if [ $? -eq 0 ]; then
  echo "Docker container started successfully."
else
  echo "Docker container start failed."
  exit 1
fi