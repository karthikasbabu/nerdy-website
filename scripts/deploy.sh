#!/bin/bash

# Set variables
IMAGE_NAME="nerdy-web"
IMAGE_TAG="latest"
DOCKERFILE_PATH="/NI/nerdy-website/Dockerfile"
APP_DIR="/NI/nerdy-website"
PUBLIC_DIR="$APP_DIR/public"

# Set target branch: 'develop' or 'main'
BRANCH="develop"

# Pull the branch
echo "Pulling from origin/${BRANCH}..."
git pull origin "${BRANCH}"

# Stop and remove any existing container
docker stop nerdy-web 
docker rm nerdy-web 

# Loop until a valid rename is done
echo "APP_DIR: $APP_DIR"
echo "PUBLIC_DIR: $PUBLIC_DIR"

cd "$PUBLIC_DIR" || exit 1
while true; do
    if [ "$BRANCH" == "develop" ]; then
        if [ -f "beta.robots.txt" ]; then
            cp beta.robots.txt robots.txt
            echo "Copied beta.robots.txt to robots.txt"
            break
        else
            echo "beta.robots.txt not found. Retrying..."
        fi
    elif [ "$BRANCH" == "main" ]; then
        if [ -f "live.robots.txt" ]; then
            cp live.robots.txt robots.txt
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
docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" -f "${DOCKERFILE_PATH}" "$APP_DIR"

if [ $? -ne 0 ]; then
    echo "Docker build failed."
    exit 1
fi

# Run the Docker container
echo "Running Docker container..."
docker run -d --name nerdy-web -p 3000:3000 "${IMAGE_NAME}:${IMAGE_TAG}"

if [ $? -ne 0 ]; then
    echo "Docker container failed to start."
    exit 1
fi

echo "Deployment Successful !"