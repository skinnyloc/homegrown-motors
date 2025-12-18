# GitHub Deployment Checklist

Follow these steps to push your Homegrown Motors website to GitHub.

## Prerequisites
- GitHub account (create one at github.com if you don't have one)
- Git installed on your computer

---

## Step 1: Create GitHub Repository

1. **Go to GitHub:**
   - Navigate to [github.com](https://github.com)
   - Log in to your account

2. **Create New Repository:**
   - Click the **"+"** icon in top right corner
   - Select **"New repository"**

3. **Repository Settings:**
   - **Repository name:** `homegrown-motors` (or your preferred name)
   - **Description:** "Mobile mechanic website for Homegrown Motors LLC"
   - **Visibility:** Choose **Public** or **Private**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
   - Click **"Create repository"**

4. **Copy Repository URL:**
   - After creation, you'll see a URL like:
     ```
     https://github.com/YOUR_USERNAME/homegrown-motors.git
     ```
   - Copy this URL (you'll need it in Step 3)

---

## Step 2: Prepare Your Local Repository

Open Terminal and navigate to your project:

```bash
cd "/Users/homegrownentllc/Documents/My Created Apps/Car App/homegrown-motors"
```

### Verify Your Files

Check what files will be committed:

```bash
git status
```

**IMPORTANT:** Make sure `.env.local` is NOT listed!
- If you see `.env.local` in the list, STOP and check your `.gitignore`
- The `.env.local` file contains your EmailJS credentials and should NEVER be pushed to GitHub
- The `.gitignore` file already excludes it (line: `.env*`)

---

## Step 3: Push to GitHub

Run these commands one by one:

### 1. Initialize Git (if not already done)
```bash
git init
```

### 2. Add all files to staging
```bash
git add .
```

### 3. Create your first commit
```bash
git commit -m "Initial commit: Homegrown Motors website"
```

### 4. Rename branch to main
```bash
git branch -M main
```

### 5. Add your GitHub repository as remote
**Replace `YOUR_USERNAME` with your actual GitHub username:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/homegrown-motors.git
```

**Example:**
```bash
git remote add origin https://github.com/john-doe/homegrown-motors.git
```

### 6. Push to GitHub
```bash
git push -u origin main
```

**If prompted for credentials:**
- Username: Your GitHub username
- Password: Use a Personal Access Token (not your password)
  - Create token at: Settings → Developer settings → Personal access tokens → Tokens (classic)
  - Or use GitHub CLI: `gh auth login`

---

## Step 4: Verify on GitHub

1. Go to your repository on GitHub
2. Refresh the page
3. You should see all your files (except `.env.local` and `node_modules/`)

**Checklist - You should see:**
- ✅ `app/` folder
- ✅ `components/` folder
- ✅ `data/` folder
- ✅ `public/` folder
- ✅ `package.json`
- ✅ `README.md`
- ✅ `.env.example` (this is okay to push)
- ❌ `.env.local` (should NOT be visible - contains your secrets!)
- ❌ `node_modules/` (should NOT be visible - too large)
- ❌ `.next/` (should NOT be visible - build folder)

---

## Step 5: Making Updates Later

After making changes to your site:

```bash
# Check what changed
git status

# Add all changes
git add .

# Commit with a message
git commit -m "Description of what you changed"

# Push to GitHub
git push
```

**Example workflow:**
```bash
git add .
git commit -m "Updated phone number and added new car listing"
git push
```

---

## Troubleshooting

### "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/homegrown-motors.git
```

### "Updates were rejected because the remote contains work"
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Need to reset and start over?
```bash
rm -rf .git
git init
# Then start from Step 3 again
```

---

## Next Step: Deploy to Vercel

Once your code is on GitHub, proceed to **VERCEL-DEPLOY.md** for deployment instructions.

---

## Security Reminder

**NEVER commit these files:**
- ❌ `.env.local` (contains your EmailJS credentials)
- ❌ Any file with passwords or API keys
- ❌ `node_modules/` (too large, managed by npm)

**Safe to commit:**
- ✅ `.env.example` (template with no real credentials)
- ✅ All code files (`.tsx`, `.ts`, `.css`)
- ✅ `README.md` and documentation
- ✅ Configuration files (`package.json`, `tsconfig.json`, etc.)
