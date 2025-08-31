#!/bin/bash

# Set variables
IMAGE_NAME="nerdy-web"
IMAGE_TAG="latest"
DOCKERFILE_PATH="/NI/nerdy-website/Dockerfile"
APP_DIR="/NI/nerdy-website"
PUBLIC_DIR="$APP_DIR/public"

# Set target branch: 'develop' or 'main'
BRANCH="develop"

# Stop and remove any existing container
docker stop nerdy-web 2>/dev/null || true
docker rm -f nerdy-web 2>/dev/null || true

# Go to app dir
cd "$APP_DIR" || exit 1

# Ensure no local changes mess with git pull
echo "Cleaning up local changes..."
git reset --hard            # throw away local changes (like modified deploy.sh)
git clean -fd               # remove untracked files (like robots.txt)

# Pull the branch fresh
echo "Pulling from origin/${BRANCH}..."
git pull origin "${BRANCH}"

# Loop until a valid robots.txt is set
echo "APP_DIR: $APP_DIR"
echo "PUBLIC_DIR: $PUBLIC_DIR"

cd "$PUBLIC_DIR" || exit 1
while true; do
    if [ "$BRANCH" == "develop" ]; then
        if [ -f "beta.robots.txt" ]; then
            cp -f beta.robots.txt robots.txt
            echo "Copied beta.robots.txt to robots.txt"
            break
        else
            echo "beta.robots.txt not found. Retrying..."
        fi
    elif [ "$BRANCH" == "main" ]; then
        if [ -f "live.robots.txt" ]; then
            cp -f live.robots.txt robots.txt
            echo "Copied live.robots.txt to robots.txt"
            break
        else
            echo "live.robots.txt not found. Retrying..."
        fi
    else
        echo "Unsupported branch: $BRANCH"
        exit 1
    fi
    sleep 2  
done

# Build the Docker image
echo "Building Docker image..."
docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" -f "${DOCKERFILE_PATH}" "$APP_DIR" || {
    echo "Docker build failed."
    exit 1
}

# Remove container if it already exists
if [ "$(docker ps -aq -f name=^nerdy-web$)" ]; then
    echo "Removing existing container nerdy-web..."
    docker stop nerdy-web 2>/dev/null || true
    docker rm -f nerdy-web 2>/dev/null || true
fi

# Run the Docker container
echo "Running Docker container..."
docker run --env-file "${APP_DIR}/.env" -d --name nerdy-web -p 3000:3000 "${IMAGE_NAME}:${IMAGE_TAG}" || {
    echo "Docker container failed to start."
    exit 1
}
