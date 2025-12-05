# Get Your Public URL - Quick Guide

## ✅ Your app is running on port 3000

## 🚀 Method 1: Use the Batch Script (Easiest)

1. **Double-click** `start-ngrok.bat` in the `tetris_web` folder
2. Wait a few seconds
3. Copy the `https://` URL that appears (e.g., `https://abc123.ngrok-free.app`)
4. Share that URL with anyone!

## 🚀 Method 2: Manual Command

Open a **new terminal** and run:

```bash
cd tetris_web
ngrok http 3000
```

You'll see output like:
```
Forwarding    https://abc123.ngrok-free.app -> http://localhost:3000
```

Copy the `https://` URL!

## 🌐 View ngrok Dashboard

While ngrok is running, open this in your browser:
**http://localhost:4040**

This shows:
- Your public URL
- All incoming requests
- Connection statistics

## ⚠️ Important Notes

1. **Keep ngrok running** - Close the terminal = tunnel stops
2. **Keep dev server running** - Both must stay open
3. **URL changes** - Free ngrok gives a new URL each time (unless you sign up for a free account)

## 🔧 If Port 3000 Doesn't Work

If your app is on a different port (like 3005), use:

```bash
ngrok http 3005
```

## 🎯 Quick Checklist

- [ ] Dev server running (`npm run dev`)
- [ ] ngrok running (`ngrok http 3000`)
- [ ] Copy the HTTPS URL from ngrok
- [ ] Share and enjoy! 🎮

---

**Need help?** The ngrok dashboard at http://localhost:4040 shows everything!




