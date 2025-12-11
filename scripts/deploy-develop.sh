#!/bin/bash

set -e

# Configurable Variables
IMAGE_NAME="nerdy-web"
IMAGE_TAG="latest"
DOCKERFILE_PATH="/NI/code-repos/nerdy-web/nerdy-website/Dockerfile"
APP_DIR="/NI/code-repos/nerdy-web/nerdy-website"
PUBLIC_DIR="$APP_DIR/public"
CONTAINER_NAME="nerdy-web"
BRANCH="develop"

echo "🚀 Deploying branch: $BRANCH"

# Git Operations
cd "$APP_DIR" || exit 1
echo "🧹 Cleaning up local repo..."

git fetch origin
git reset --hard HEAD
git clean -fd

echo "🔄 Switching to branch $BRANCH..."
git checkout "$BRANCH" || git checkout -b "$BRANCH" "origin/$BRANCH"

echo "⬇️ Pulling latest changes..."
git pull origin "$BRANCH"

# Robots.txt for Staging
cd "$PUBLIC_DIR" || exit 1
echo "Setting robots.txt for $BRANCH..."

if [ -f "beta.robots.txt" ]; then
    cp -f beta.robots.txt robots.txt
    echo "✅ Copied beta.robots.txt → robots.txt"
else
    echo "⚠️ beta.robots.txt not found!"
fi

# Docker Build
cd "$APP_DIR" || exit 1
echo "Building Docker image..."
docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" -f "${DOCKERFILE_PATH}" "$APP_DIR"

# Stop & Remove Old Container
echo "Stopping existing container (if running)..."
docker stop "$CONTAINER_NAME" || true

echo "🧹 Removing old container..."
docker rm "$CONTAINER_NAME" || true

# Run New Container
echo "🏃 Running new container..."
docker run --env-file "${APP_DIR}/.env" \
    -d --name "$CONTAINER_NAME" -p 3000:3000 \
    "${IMAGE_NAME}:${IMAGE_TAG}"

echo "✅ Deployment complete for branch: $BRANCH"
