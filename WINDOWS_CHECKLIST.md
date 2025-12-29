# ✅ WINDOWS SETUP CHECKLIST

## 📋 Follow These Steps in Order:

### ☐ Step 1: Install Node.js
- [ ] Go to https://nodejs.org
- [ ] Download LTS version
- [ ] Run installer (click Next through everything)
- [ ] **RESTART YOUR COMPUTER**

### ☐ Step 2: Create Folder
- [ ] Create folder on Desktop called `baby-planning`
- [ ] Download ALL project files
- [ ] Copy files into `Desktop\baby-planning`

### ☐ Step 3: Install Packages
- [ ] Press Windows Key + R
- [ ] Type `cmd` and press Enter
- [ ] Type: `cd Desktop\baby-planning`
- [ ] Type: `npm install`
- [ ] Wait 2-3 minutes (ignore warnings)

### ☐ Step 4: Test Locally
- [ ] Double-click `START.bat` in your folder
- [ ] Browser opens to http://localhost:3000
- [ ] Dashboard loads successfully ✨

### ☐ Step 5: Deploy to Vercel
- [ ] Open Command Prompt: `cd Desktop\baby-planning`
- [ ] Type: `npm install -g vercel`
- [ ] Type: `vercel login` (browser opens)
- [ ] Type: `vercel --prod`
- [ ] Answer questions (mostly just press Enter)
- [ ] Get your live URL! 🎉

---

## 📁 Required Files

Make sure you have ALL of these in `Desktop\baby-planning`:

```
✓ package.json
✓ index.html
✓ vite.config.js
✓ vercel.json
✓ .gitignore
✓ START.bat
✓ src\main.jsx
✓ src\BabyPlanningDashboard.jsx
✓ WINDOWS_SETUP.md (read this!)
✓ WINDOWS_VERCEL.md (deployment guide)
```

---

## 🆘 Having Issues?

### Command not found errors
→ Restart computer after installing Node.js

### npm install fails
→ Make sure you're in the right folder: `cd Desktop\baby-planning`

### Port 3000 in use
→ Close any other apps, or change port in vite.config.js

### Vercel deployment stuck
→ Just wait 2-3 minutes on first deploy

---

## 🎉 Success Looks Like:

1. **Local:** `START.bat` opens dashboard at localhost:3000
2. **Online:** Vercel gives you a URL like `https://baby-planning-xyz.vercel.app`
3. **Share:** Send URL to family/friends - they can access from anywhere!

---

**Start with:** WINDOWS_SETUP.md
**Then read:** WINDOWS_VERCEL.md

Good luck! 👶
