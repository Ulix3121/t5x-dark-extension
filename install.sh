#!/bin/bash
# T5X Dark Extension Installer for macOS / Linux (Cursor / VS Code)

REPO_URL="https://github.com/YOUR_GITHUB_USERNAME/t5x-dark-extension.git"
EDITOR="${1:-cursor}" # Default to cursor, allows 'vscode' as argument

PUBLISHER="T5X"
NAME="t5x-dark"
VERSION="1.0.0"
FOLDER_NAME="$PUBLISHER.$NAME-$VERSION"

if [ "$EDITOR" = "vscode" ]; then
    TARGET_BASE_DIR="$HOME/.vscode/extensions"
else
    TARGET_BASE_DIR="$HOME/.cursor/extensions"
fi

TARGET_DIR="$TARGET_BASE_DIR/$FOLDER_NAME"
TEMP_DIR="/tmp/t5x-dark-install-temp"

echo "=================================================="
echo "  T5X Dark Extension Installer"
echo "=================================================="
echo "Repository: $REPO_URL"
echo "Target: $TARGET_DIR"
echo ""

# Check for git
if ! command -v git &> /dev/null; then
    echo "Error: 'git' is not installed or not in PATH."
    exit 1
fi

# Clean up temp if exists
if [ -d "$TEMP_DIR" ]; then
    rm -rf "$TEMP_DIR"
fi

echo "Downloading extension from repository..."
git clone "$REPO_URL" "$TEMP_DIR" --depth 1
if [ $? -ne 0 ]; then
    echo "Failed to clone repository. Please check the URL."
    rm -rf "$TEMP_DIR"
    exit 1
fi

echo "Installing to $EDITOR extensions folder..."
mkdir -p "$TARGET_BASE_DIR"

if [ -d "$TARGET_DIR" ]; then
    echo "Removing previous installation..."
    rm -rf "$TARGET_DIR"
fi

mkdir -p "$TARGET_DIR"
cp -r "$TEMP_DIR/." "$TARGET_DIR/"

# Clean up temp
rm -rf "$TEMP_DIR"

echo ""
echo "=================================================="
echo "  Installation Successful!"
echo "=================================================="
echo "Please restart $EDITOR."
echo "Then, open settings and apply:"
echo "  - Color Theme: 'T5X Dark'"
echo "  - File Icon Theme: 'T5X Icons'"
echo ""
echo "Tip: Run '$EDITOR' from your terminal to restart."
