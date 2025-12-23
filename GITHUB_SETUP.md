# Quick GitHub Repository Setup

## Step 1: Authenticate with GitHub

Run this command and follow the prompts:
```bash
~/gh auth login
```

Choose:
- GitHub.com
- HTTPS (recommended)
- Authenticate Git with your GitHub credentials? (Yes)
- Login with a web browser (recommended)

## Step 2: Create and Push Repository

After authentication, run:
```bash
~/gh repo create ReactNativeApp --public --source=. --remote=origin --push
```

Or simply run the setup script:
```bash
./setup-github.sh
```

## Alternative: Manual Setup

If you prefer not to use GitHub CLI:

1. Visit https://github.com/new
2. Repository name: `ReactNativeApp`
3. Choose Public or Private
4. **DO NOT** check "Initialize this repository with a README"
5. Click "Create repository"
6. Run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/ReactNativeApp.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

