#!/bin/bash

# Set variables
IMAGE_NAME="nerdy-web"
IMAGE_TAG="latest"
DOCKERFILE_PATH="/NI/nerdy-website/Dockerfile"
APP_DIR="/NI/nerdy-website"
PUBLIC_DIR="$APP_DIR/public"

# Go to the app directory
cd "$APP_DIR" || exit 1

# Get the current branch
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
echo "Current branch is: $CURRENT_BRANCH"

# Set branch and container name based on the current branch
if [ "$CURRENT_BRANCH" == "main" ]; then
    BRANCH="main"
    CONTAINER_NAME="nerdy-prod"
elif [ "$CURRENT_BRANCH" == "develop" ]; then
    BRANCH="develop"
    CONTAINER_NAME="nerdy-web"
else
    echo "Branch $CURRENT_BRANCH is not supported for deployment."
    exit 1
fi

echo "Deploying branch: $BRANCH with container name: $CONTAINER_NAME"

# Stop and remove any existing container with that name
docker stop "$CONTAINER_NAME" 2>/dev/null || true
docker rm -f "$CONTAINER_NAME" 2>/dev/null || true

# Clean local changes
echo "Cleaning up local changes..."
git reset --hard
git clean -fd

# Pull the latest code from the branch
echo "Pulling from origin/${BRANCH}..."
git pull origin "${BRANCH}"

# Set the correct robots.txt file based on the branch
cd "$PUBLIC_DIR" || exit 1
if [ "$BRANCH" == "develop" ]; then
    cp -f beta.robots.txt robots.txt
    echo "Copied beta.robots.txt to robots.txt"
elif [ "$BRANCH" == "main" ]; then
    cp -f live.robots.txt robots.txt
    echo "Copied live.robots.txt to robots.txt"
else
    echo "Unsupported branch for robots.txt"
    exit 1
fi

# Build the Docker image
echo "Building Docker image..."
docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" -f "${DOCKERFILE_PATH}" "$APP_DIR" || {
    echo "Docker build failed."
    exit 1
}

# Run the Docker container
echo "Running Docker container..."
docker run --env-file "${APP_DIR}/.env" -d --name "$CONTAINER_NAME" -p 3000:3000 "${IMAGE_NAME}:${IMAGE_TAG}" || {
    echo "Docker container failed to start."
    exit 1
}

echo "Deployment completed for $CONTAINER_NAME."
