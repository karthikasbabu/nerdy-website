#!/bin/bash

# ==============================
# Configurable Variables
# ==============================
IMAGE_NAME="nerdy-web"
IMAGE_TAG="latest"
DOCKERFILE_PATH="/NI/nerdy-website/Dockerfile"
APP_DIR="/NI/nerdy-website"
PUBLIC_DIR="$APP_DIR/public"
CONTAINER_NAME="nerdy-web"
BRANCH="develop"

echo "🚀 Deploying branch: $BRANCH"

# ==============================
# Stop & Remove Existing Container
# ==============================
docker stop "$CONTAINER_NAME" 2>/dev/null || true
docker rm -f "$CONTAINER_NAME" 2>/dev/null || true

# ==============================
# Git Operations
# ==============================
cd "$APP_DIR" || exit 1
echo "🧹 Cleaning up local repo..."
git fetch origin
git reset --hard HEAD
git clean -fd

echo "🔄 Checking out branch $BRANCH..."
git checkout "$BRANCH" || git checkout -b "$BRANCH" "origin/$BRANCH"

echo "⬇️ Pulling latest code from origin/$BRANCH..."
git pull --rebase origin "$BRANCH" || git pull --no-rebase origin "$BRANCH"

# ==============================
# Robots.txt for Staging
# ==============================
cd "$PUBLIC_DIR" || exit 1
echo "⚙️ Setting robots.txt for $BRANCH..."

if [ -f "beta.robots.txt" ]; then
    cp -f beta.robots.txt robots.txt
    echo "✅ Copied beta.robots.txt → robots.txt"
else
    echo "⚠️ beta.robots.txt not found!"
fi

# ==============================
# Docker Build & Run
# ==============================
cd "$APP_DIR" || exit 1
echo "🐳 Building Docker image..."
docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" -f "${DOCKERFILE_PATH}" "$APP_DIR" || {
    echo "❌ Docker build failed."
    exit 1
}

echo "🏃 Running Docker container..."
docker run --env-file "${APP_DIR}/.env" -d --name "$CONTAINER_NAME" -p 3000:3000 "${IMAGE_NAME}:${IMAGE_TAG}" || {
    echo "❌ Docker container failed to start."
    exit 1
}

echo "✅ Deployment complete for branch: $BRANCH"
