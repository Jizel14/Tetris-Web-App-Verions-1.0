# Exposing Tetris Web App to Internet

This guide shows you how to access your Tetris game from anywhere on the internet.

## Option 1: Using ngrok (Easiest - Recommended)

### Step 1: Install ngrok

**Windows:**
1. Download ngrok from https://ngrok.com/download
2. Extract the `ngrok.exe` file
3. Add it to your PATH or place it in a folder you can access

**Or use Chocolatey:**
```powershell
choco install ngrok
```

**Or use npm (if you have Node.js):**
```bash
npm install -g ngrok
```

### Step 2: Start Your Next.js Server

```bash
cd tetris_web
npm run dev
```

Make sure the server is running on `http://localhost:3000`

### Step 3: Create ngrok Tunnel

Open a new terminal/command prompt and run:

```bash
ngrok http 3000
```

You'll see output like:
```
Forwarding    https://abc123.ngrok.io -> http://localhost:3000
```

### Step 4: Share the URL

Copy the `https://` URL (e.g., `https://abc123.ngrok.io`) and share it with anyone you want to access your game!

**Note:** The free ngrok plan gives you a random URL each time. For a fixed URL, you need a paid plan.

### Step 5: Keep Both Terminals Running

- Keep the `npm run dev` terminal running
- Keep the `ngrok http 3000` terminal running
- Both need to stay open for the tunnel to work

---

## Option 2: Using localtunnel (Alternative)

### Install localtunnel:

```bash
npm install -g localtunnel
```

### Start tunnel:

```bash
lt --port 3000
```

This will give you a URL like `https://random-name.loca.lt`

---

## Option 3: Manual Port Forwarding (Advanced)

### Step 1: Find Your Local IP Address

**Windows:**
```powershell
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

### Step 2: Configure Router Port Forwarding

1. Open your router's admin panel (usually `192.168.1.1` or `192.168.0.1`)
2. Log in with admin credentials
3. Find "Port Forwarding" or "Virtual Server" settings
4. Add a new rule:
   - **External Port**: 3000 (or any port you want)
   - **Internal IP**: Your computer's IP (from Step 1)
   - **Internal Port**: 3000
   - **Protocol**: TCP
5. Save the settings

### Step 3: Find Your Public IP

Visit: https://whatismyipaddress.com/

### Step 4: Configure Windows Firewall

1. Open Windows Defender Firewall
2. Click "Advanced settings"
3. Click "Inbound Rules" → "New Rule"
4. Select "Port" → Next
5. Select "TCP" and enter port `3000`
6. Allow the connection
7. Apply to all profiles
8. Name it "Tetris Web App"

### Step 5: Access Your App

Use your public IP: `http://YOUR_PUBLIC_IP:3000`

**Note:** Your public IP may change if you don't have a static IP. Consider using a dynamic DNS service.

---

## Option 4: Using Cloudflare Tunnel (Free & Permanent)

### Step 1: Install cloudflared

Download from: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/

### Step 2: Authenticate

```bash
cloudflared tunnel login
```

### Step 3: Create Tunnel

```bash
cloudflared tunnel create tetris-game
```

### Step 4: Run Tunnel

```bash
cloudflared tunnel --url http://localhost:3000
```

This gives you a permanent `*.trycloudflare.com` URL.

---

## Security Considerations

⚠️ **Important Security Notes:**

1. **Development Mode**: The app is running in development mode, which is not secure for production
2. **No HTTPS**: Unless using ngrok/cloudflare, your connection won't be encrypted
3. **Database**: SQLite database is local - be careful with data
4. **JWT Secret**: Make sure your `.env` file has a strong `JWT_SECRET`
5. **Firewall**: Only expose what's necessary

### For Production:

1. Build the app: `npm run build`
2. Use a production server (Vercel, Railway, Render, etc.)
3. Use a production database (PostgreSQL)
4. Set up proper HTTPS/SSL
5. Use environment variables for secrets

---

## Quick Start Script

Create a file `start-public.bat` (Windows):

```batch
@echo off
echo Starting Tetris Web App...
start cmd /k "cd /d %~dp0 && npm run dev"
timeout /t 3
echo Starting ngrok tunnel...
start cmd /k "ngrok http 3000"
echo.
echo Your app is starting!
echo Check the ngrok window for your public URL.
pause
```

---

## Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- -p 3001
# Then: ngrok http 3001
```

### ngrok Not Found
- Make sure ngrok is in your PATH
- Or use full path: `C:\path\to\ngrok.exe http 3000`

### Connection Refused
- Make sure your Next.js server is running
- Check that it's on port 3000
- Verify firewall settings

### Can't Access from Internet
- Check router port forwarding settings
- Verify Windows Firewall allows port 3000
- Make sure your ISP doesn't block incoming connections

---

## Recommended: Use ngrok for Quick Testing

For quick sharing and testing, **ngrok is the easiest option**. Just run:

```bash
# Terminal 1
npm run dev

# Terminal 2
ngrok http 3000
```

Share the ngrok URL and you're done! 🚀

