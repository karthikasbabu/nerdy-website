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

# ==============================
# Determine Branch (auto/manual)
# ==============================
if [ -n "$1" ]; then
    BRANCH="$1"
else
    # Detect current git branch
    cd "$APP_DIR" || exit 1
    BRANCH=$(git rev-parse --abbrev-ref HEAD)
    echo "Detected current branch: $BRANCH"
fi

# Validate branch
if [[ "$BRANCH" != "main" && "$BRANCH" != "develop" ]]; then
    echo "❌ Unsupported branch: $BRANCH"
    echo "Use: ./deploy.sh main  or  ./deploy.sh develop"
    exit 1
fi

echo "🔹 Deploying branch: $BRANCH"

# ==============================
# Stop & Remove Existing Container
# ==============================
docker stop "$CONTAINER_NAME" 2>/dev/null || true
docker rm -f "$CONTAINER_NAME" 2>/dev/null || true

# ==============================
# Git Operations
# ==============================
cd "$APP_DIR" || exit 1
echo "Cleaning up local repo..."
git fetch origin
git reset --hard HEAD
git clean -fd

echo "Checking out branch $BRANCH..."
git checkout "$BRANCH" || git checkout -b "$BRANCH" "origin/$BRANCH"

echo "Pulling latest code from origin/$BRANCH..."
git pull --rebase origin "$BRANCH" || git pull --no-rebase origin "$BRANCH"

# ==============================
# Robots.txt Management
# ==============================
cd "$PUBLIC_DIR" || exit 1
echo "Setting correct robots.txt for $BRANCH..."

if [ "$BRANCH" == "develop" ]; then
    SRC_FILE="beta.robots.txt"
elif [ "$BRANCH" == "main" ]; then
    SRC_FILE="live.robots.txt"
fi

if [ -f "$SRC_FILE" ]; then
    cp -f "$SRC_FILE" robots.txt
    echo "✅ Copied $SRC_FILE → robots.txt"
else
    echo "⚠️ $SRC_FILE not found in $PUBLIC_DIR"
fi

# ==============================
# Docker Build & Run
# ==============================
echo "Building Docker image..."
docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" -f "${DOCKERFILE_PATH}" "$APP_DIR" || {
    echo "❌ Docker build failed."
    exit 1
}

echo "Running Docker container..."
docker run --env-file "${APP_DIR}/.env" -d --name "$CONTAINER_NAME" -p 3000:3000 "${IMAGE_NAME}:${IMAGE_TAG}" || {
    echo "❌ Docker container failed to start."
    exit 1
}

echo "✅ Deployment complete for branch: $BRANCH"
