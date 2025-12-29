# 🪟 Windows Setup Guide - Baby Planning Dashboard

## 📥 Step 1: Install Node.js (5 minutes)

1. Go to: **https://nodejs.org**
2. Click the big green **"Download Node.js (LTS)"** button
3. Run the downloaded `.msi` file
4. Click **"Next"** through all the prompts (accept all defaults)
5. **Restart your computer** after installation

---

## 📁 Step 2: Set Up Project Folder (2 minutes)

1. Create a folder on your **Desktop** called `baby-planning`
2. Download all the project files 
3. Copy them into `Desktop\baby-planning`

**Your folder should contain:**
```
Desktop\baby-planning\
├── package.json
├── index.html
├── vite.config.js
├── vercel.json
├── .gitignore
├── README.md
├── START.bat          ← Double-click this to run!
└── src\
    ├── main.jsx
    └── BabyPlanningDashboard.jsx
```

---

## 🔧 Step 3: Install Dependencies (One Time - 3 minutes)

1. Press **Windows Key + R**
2. Type: `cmd` and press **Enter**
3. Type these commands:

```cmd
cd Desktop\baby-planning
npm install
```

Wait 2-3 minutes for it to finish. You'll see lots of text scrolling by - that's normal!

---

## 🚀 Step 4: Run the App!

**Easy Way:**
- Double-click **`START.bat`** in your folder
- Your browser will open automatically!

**Command Prompt Way:**
```cmd
cd Desktop\baby-planning
npm start
```

The app will open at: **http://localhost:3000**

---

## 🛑 Stopping the App

- Close the Command Prompt window
- Or press **Ctrl + C** in the window, then type `Y` and press Enter

---

## 🌐 Deploy to Vercel (Make it Live Online)

### Method 1: Vercel CLI (Recommended)

```cmd
cd Desktop\baby-planning

:: Install Vercel globally
npm install -g vercel

:: Login (opens browser)
vercel login

:: Deploy!
vercel --prod
```

**Answer the questions:**
- Set up and deploy? → **Y**
- Which scope? → Press **Enter**
- Link to existing? → **N**
- Project name? → Press **Enter**
- Directory? → Press **Enter**
- Override settings? → **N**

You'll get a live URL! 🎉

### Method 2: Manual Upload (Easiest)

```cmd
cd Desktop\baby-planning

:: Build the project
npm run build
```

Then:
1. Go to **vercel.com/new**
2. Sign in (create free account)
3. Click **"Browse"** and select your `baby-planning` folder
4. Click **"Deploy"**

Done! You'll get a URL like: `https://baby-planning-xxx.vercel.app`

---

## 🔄 Updating Later

After making changes to your code:

**If using CLI:**
```cmd
cd Desktop\baby-planning
vercel --prod
```

**If using manual upload:**
```cmd
npm run build
```
Then re-upload the folder to Vercel.

---

## 🆘 Troubleshooting

### "npm is not recognized"
- Node.js didn't install correctly
- Restart your computer
- Re-install Node.js from nodejs.org

### Port 3000 already in use
- Close any other apps running on port 3000
- Or change the port in `vite.config.js` to 3001

### Build errors
- Make sure you're in the right folder: `cd Desktop\baby-planning`
- Try: `npm install` again
- Delete `node_modules` folder and run `npm install` again

---

## ✅ You're All Set!

- **Local app**: Double-click `START.bat`
- **Deploy**: `vercel --prod`
- **Share**: Send the Vercel URL to family/friends!

Enjoy planning for your baby! 👶
