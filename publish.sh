#!/bin/bash

set -e

# ============================================================
# Configuration
# ============================================================

PROJECT_ROOT="$(pwd)"
CURRENT_BRANCH="$(git branch --show-current)"
TIMESTAMP="$(date '+%Y-%m-%d %H:%M:%S')"

DEPLOY_DIR="/tmp/gcl_personnel_pages"
WORKTREE_DIR="/tmp/gcl_personnel_gh_pages_wt"

MAIN_BASE_HREF="/gcl_personnel/"
RESERVATION_BASE_HREF="/gcl_personnel/reservation/"
DOCS_SOURCE_DIR="$PROJECT_ROOT/documentation/animated_flows"

DOCS_ONLY=false
STAGE_ONLY=false

for arg in "$@"; do
    case "$arg" in
        --docs-only)
            DOCS_ONLY=true
            ;;
        --stage-only)
            STAGE_ONLY=true
            ;;
        -h|--help)
            echo "Usage: ./publish.sh [--docs-only] [--stage-only]"
            echo "  --docs-only   Preserve existing MVP files from gh-pages and update /documentation/ only"
            echo "  --stage-only  Assemble the deployment artifact in $DEPLOY_DIR without committing or pushing"
            exit 0
            ;;
        *)
            echo "ERROR: Unknown option: $arg"
            exit 1
            ;;
    esac
done


# ============================================================
# Safety checks
# ============================================================

echo "=== Checking repository ==="

if [ -z "$CURRENT_BRANCH" ]; then
    echo "ERROR: Could not determine current Git branch."
    exit 1
fi

if [ "$CURRENT_BRANCH" = "gh-pages" ]; then
    echo "ERROR: Run this script from the main/development branch."
    exit 1
fi

if [ ! -f "pubspec.yaml" ]; then
    echo "ERROR: pubspec.yaml not found."
    echo "Run this script from the gcl_personnel project root."
    exit 1
fi

if [ ! -d "sharepoint_reservation_app" ]; then
    echo "ERROR: sharepoint_reservation_app directory not found."
    exit 1
fi

for doc_file in index.html reservation.html working_schedule.html working-reports.html styles.css presentation.js; do
    if [ ! -f "$DOCS_SOURCE_DIR/$doc_file" ]; then
        echo "ERROR: Required documentation file missing: $DOCS_SOURCE_DIR/$doc_file"
        exit 1
    fi
done


# ============================================================
# Prepare temporary deployment directory
# ============================================================

echo "=== Preparing deployment directory ==="

rm -rf "$DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR"


# ============================================================
# Build or preserve MVP applications
# ============================================================

if [ "$DOCS_ONLY" = true ]; then
    echo ""
    echo "============================================================"
    echo " Preserving existing MVP deployment from gh-pages"
    echo "============================================================"

    if git show-ref --verify --quiet refs/remotes/origin/gh-pages; then
        MVP_REF="origin/gh-pages"
    elif git show-ref --verify --quiet refs/heads/gh-pages; then
        MVP_REF="gh-pages"
    else
        echo "ERROR: Neither origin/gh-pages nor local gh-pages branch exists."
        exit 1
    fi

    git archive "$MVP_REF" | tar -x -C "$DEPLOY_DIR"
    rm -rf "$DEPLOY_DIR/documentation"
else
    # Build MAIN Flutter application
    echo ""
    echo "============================================================"
    echo " Building gcl_personnel"
    echo "============================================================"

    flutter clean
    flutter pub get

    flutter build web \
        --release \
        --base-href "$MAIN_BASE_HREF"

    echo "=== Preparing main application ==="
    cp -r build/web/. "$DEPLOY_DIR/"

    # Build RESERVATION Flutter application
    echo ""
    echo "============================================================"
    echo " Building sharepoint_reservation_app"
    echo "============================================================"

    cd "$PROJECT_ROOT/sharepoint_reservation_app"

    flutter clean
    flutter pub get

    flutter build web \
        --release \
        --base-href "$RESERVATION_BASE_HREF"

    echo "=== Preparing reservation application ==="
    mkdir -p "$DEPLOY_DIR/reservation"
    cp -r build/web/. "$DEPLOY_DIR/reservation/"

    cd "$PROJECT_ROOT"
fi


# ============================================================
# Copy Animated Workflow Documentation
#
# Result:
# gh-pages/
# ├── index.html (Main MVP)
# ├── reservation/
# │   └── index.html (Reservation MVP)
# └── documentation/
#     ├── index.html
#     ├── reservation.html
#     ├── working_schedule.html
#     ├── working-reports.html
#     ├── styles.css
#     └── presentation.js
# ============================================================

echo ""
echo "============================================================"
echo " Adding animated documentation (/documentation/)"
echo "============================================================"

mkdir -p "$DEPLOY_DIR/documentation"
cp -r "$DOCS_SOURCE_DIR"/. "$DEPLOY_DIR/documentation/"

# GitHub Pages should not process this as a Jekyll site.
touch "$DEPLOY_DIR/.nojekyll"


# ============================================================
# Show deployment structure
# ============================================================

echo ""
echo "=== Deployment structure ==="

echo ""
echo "Main application:"
echo "  ./index.html"

echo ""
echo "Reservation application:"
echo "  ./reservation/index.html"

echo ""
echo "Animated documentation:"
echo "  ./documentation/index.html"

echo ""
echo "Files staged:"
(cd "$DEPLOY_DIR" && find . -maxdepth 2 -type f | sort)

if [ "$STAGE_ONLY" = true ]; then
    echo ""
    echo "Stage-only mode enabled. Deployment artifact ready at: $DEPLOY_DIR"
    exit 0
fi


# ============================================================
# Deploy to gh-pages safely via temporary git worktree
# ============================================================

echo ""
echo "============================================================"
echo " Deploying to gh-pages"
echo "============================================================"

rm -rf "$WORKTREE_DIR"
git worktree prune

if git show-ref --verify --quiet refs/heads/gh-pages; then
    git worktree add "$WORKTREE_DIR" gh-pages
elif git show-ref --verify --quiet refs/remotes/origin/gh-pages; then
    git worktree add -B gh-pages "$WORKTREE_DIR" origin/gh-pages
else
    git worktree add --orphan -b gh-pages "$WORKTREE_DIR"
fi

cleanup_worktree() {
    cd "$PROJECT_ROOT"
    git worktree remove --force "$WORKTREE_DIR" 2>/dev/null || rm -rf "$WORKTREE_DIR"
    git worktree prune
}
trap cleanup_worktree EXIT

echo "=== Updating gh-pages worktree ==="
find "$WORKTREE_DIR" -mindepth 1 -maxdepth 1 ! -name ".git" -exec rm -rf {} \;
cp -r "$DEPLOY_DIR"/. "$WORKTREE_DIR"/

echo ""
echo "=== Committing deployment ==="
git -C "$WORKTREE_DIR" add -A

if git -C "$WORKTREE_DIR" diff --cached --quiet; then
    echo "No changes detected."
else
    git -C "$WORKTREE_DIR" commit \
        -m "Deploy MVP and animated documentation last update: ${TIMESTAMP}"
fi

echo ""
echo "=== Pushing gh-pages ==="
git -C "$WORKTREE_DIR" push --force origin gh-pages


# ============================================================
# Cleanup
# ============================================================

echo ""
echo "=== Cleanup ==="
rm -rf "$DEPLOY_DIR"


# ============================================================
# Complete
# ============================================================

echo ""
echo "============================================================"
echo " Deployment completed successfully!"
echo "============================================================"

echo ""
echo "Main:"
echo "https://t48189588-del.github.io/gcl_personnel/"

echo ""
echo "Reservation:"
echo "https://t48189588-del.github.io/gcl_personnel/reservation/"

echo ""
echo "Documentation:"
echo "https://t48189588-del.github.io/gcl_personnel/documentation/"
