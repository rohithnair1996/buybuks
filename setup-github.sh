#!/bin/bash

# Script to create GitHub repository and push code
# Make sure you have GitHub CLI installed or follow manual instructions

REPO_NAME="ReactNativeApp"

echo "🚀 Setting up GitHub repository for $REPO_NAME..."

# Check for GitHub CLI (system-wide or local)
GH_CMD=""
if command -v gh &> /dev/null; then
    GH_CMD="gh"
elif [ -f ~/gh ] && [ -x ~/gh ]; then
    GH_CMD="~/gh"
fi

# Check if GitHub CLI is installed
if [ -n "$GH_CMD" ]; then
    # Expand ~ if needed
    if [[ "$GH_CMD" == ~/* ]]; then
        GH_CMD="${GH_CMD/#\~/$HOME}"
    fi
    echo "✅ GitHub CLI found!"
    
    # Check if user is logged in
    if $GH_CMD auth status &> /dev/null; then
        echo "✅ GitHub CLI authenticated!"
        
        # Create repository on GitHub
        echo "📦 Creating repository on GitHub..."
        $GH_CMD repo create $REPO_NAME --public --source=. --remote=origin --push
        
        if [ $? -eq 0 ]; then
            echo "✅ Repository created and code pushed successfully!"
            echo "🔗 Repository URL: $($GH_CMD repo view --web)"
        else
            echo "❌ Failed to create repository. You may need to:"
            echo "   1. Check if repository already exists"
            echo "   2. Verify your GitHub authentication: $GH_CMD auth login"
        fi
    else
        echo "❌ GitHub CLI not authenticated. Please run: $GH_CMD auth login"
        echo ""
        echo "After authentication, run this script again or manually run:"
        echo "  $GH_CMD repo create $REPO_NAME --public --source=. --remote=origin --push"
    fi
else
    echo "❌ GitHub CLI not found."
    echo ""
    echo "To install GitHub CLI:"
    echo "  Ubuntu/Debian: sudo apt-get install gh"
    echo "  Or visit: https://cli.github.com/"
    echo ""
    echo "Alternatively, manually create the repository:"
    echo "  1. Go to https://github.com/new"
    echo "  2. Create a new repository named '$REPO_NAME' (don't initialize with README)"
    echo "  3. Then run these commands:"
    echo "     git remote add origin https://github.com/YOUR_USERNAME/$REPO_NAME.git"
    echo "     git branch -M main"
    echo "     git push -u origin main"
fi

