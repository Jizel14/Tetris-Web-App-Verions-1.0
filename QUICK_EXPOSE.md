# Quick Guide: Expose Your Tetris Game to Internet

## 🚀 Fastest Method (2 minutes)

### Step 1: Install ngrok

**Option A - Using npm (if you have Node.js):**
```bash
npm install -g ngrok
```

**Option B - Download directly:**
1. Go to https://ngrok.com/download
2. Download for Windows
3. Extract `ngrok.exe` to a folder (e.g., `C:\ngrok\`)
4. Add that folder to your Windows PATH

**Option C - Using Chocolatey:**
```powershell
choco install ngrok
```

### Step 2: Start Your App

Open a terminal in the `tetris_web` folder and run:
```bash
npm run dev
```

Wait until you see: `✓ Ready on http://localhost:3000`

### Step 3: Create Public Tunnel

Open a **NEW** terminal and run:
```bash
ngrok http 3000
```

You'll see something like:
```
Forwarding    https://abc123def456.ngrok-free.app -> http://localhost:3000
```

### Step 4: Share the URL! 🎉

Copy the `https://` URL and share it with anyone!

**Example:** `https://abc123def456.ngrok-free.app`

---

## 📝 Using the Batch Script (Even Easier!)

Just double-click `start-public.bat` in the `tetris_web` folder!

It will:
1. Check if ngrok is installed
2. Install it if needed
3. Start your dev server
4. Start the ngrok tunnel
5. Show you the public URL

---

## ⚠️ Important Notes

1. **Keep both terminals open** - The dev server AND ngrok must stay running
2. **Free ngrok URLs change** - Each time you restart ngrok, you get a new URL
3. **HTTPS included** - ngrok provides secure HTTPS automatically
4. **No signup needed** - Free ngrok works without account (with some limitations)

---

## 🔧 Alternative: localtunnel

If ngrok doesn't work, try localtunnel:

```bash
npm install -g localtunnel
lt --port 3000
```

This gives you a URL like: `https://random-name.loca.lt`

---

## 🌐 For Permanent URL

If you want a permanent URL that doesn't change:

1. Sign up at https://ngrok.com (free account)
2. Get your authtoken from the dashboard
3. Run: `ngrok config add-authtoken YOUR_TOKEN`
4. Use: `ngrok http 3000 --domain=your-custom-domain.ngrok-free.app`

---

## 🆘 Troubleshooting

**"ngrok not found"**
- Make sure ngrok is in your PATH
- Or use full path: `C:\path\to\ngrok.exe http 3000`

**"Port 3000 already in use"**
- Change port: `npm run dev -- -p 3001`
- Then: `ngrok http 3001`

**"Connection refused"**
- Make sure `npm run dev` is running first
- Wait a few seconds after starting the dev server

---

## ✅ Quick Checklist

- [ ] Node.js installed
- [ ] ngrok installed (`npm install -g ngrok`)
- [ ] Dev server running (`npm run dev`)
- [ ] ngrok tunnel running (`ngrok http 3000`)
- [ ] Copy the HTTPS URL from ngrok
- [ ] Share and enjoy! 🎮

---

**Need more help?** See `EXPOSE_TO_INTERNET.md` for detailed instructions.

