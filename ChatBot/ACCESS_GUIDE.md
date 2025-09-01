# 🌐 CEAT Sri Lanka ChatBot - Access Guide

Multiple ways to access your CEAT Tyres chatbot with shareable links!

## 🚀 Quick Access Methods

### Method 1: Direct File Access (Easiest)
Simply double-click on `index.html` file or use:
```
file:///d:/ChatBot/index.html
```
**Note**: This works locally but cannot be shared with others.

### Method 2: Windows Batch File (Recommended)
Double-click: `start_chatbot.bat`
- Automatically opens in your default browser
- No technical setup required
- Perfect for local use

## 🌐 Server-Based Access (Shareable Links)

### Method 3: Python HTTP Server
If Python is installed, run:
```bash
python server.py
```
**Access URL**: `http://localhost:8000`
**Share URL**: `http://[YOUR-IP]:8000`

### Method 4: Node.js Server (Best Performance)
If Node.js is installed, run:
```bash
node server.js
```
**Access URL**: `http://localhost:3000`
**Share URL**: `http://[YOUR-IP]:3000`

### Method 5: PowerShell Simple Server
Run this PowerShell command in the ChatBot folder:
```powershell
# Simple HTTP server using PowerShell
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:8080/')
$listener.Start()
Write-Host "Server running at http://localhost:8080"
# Then manually serve files
```
**Access URL**: `http://localhost:8080`

## 🔗 How to Get Your Shareable IP Address

### Find Your Local IP:
**Windows Command Prompt:**
```cmd
ipconfig | findstr IPv4
```

**PowerShell:**
```powershell
Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.IPAddress -like "192.168.*"}
```

### Example Shareable URLs:
If your IP is `192.168.1.100`:
- Python Server: `http://192.168.1.100:8000`
- Node.js Server: `http://192.168.1.100:3000`
- PowerShell Server: `http://192.168.1.100:8080`

## 📱 Access from Mobile Devices

1. **Connect mobile device to same WiFi network**
2. **Use the shareable URL with your IP address**
3. **Example**: `http://192.168.1.100:3000`

## ☁️ Cloud/Online Hosting Options

### GitHub Pages (Free)
1. Create GitHub repository
2. Upload chatbot files
3. Enable GitHub Pages
4. Get URL: `https://yourusername.github.io/ceat-chatbot`

### Netlify (Free)
1. Drag & drop the ChatBot folder to netlify.com
2. Get instant URL: `https://random-name.netlify.app`

### Vercel (Free)
1. Upload to Vercel platform
2. Get URL: `https://ceat-chatbot.vercel.app`

## 🔧 Troubleshooting

### If Servers Don't Start:
1. **Check if port is busy**: Try different ports (8001, 3001, etc.)
2. **Firewall issues**: Allow Python/Node.js through Windows Firewall
3. **Permission issues**: Run Command Prompt as Administrator

### If Others Can't Access:
1. **Check Windows Firewall**: Allow incoming connections
2. **Router settings**: Ensure devices are on same network
3. **IP address**: Make sure you're using the correct local IP

## 📞 Quick Start Commands

**For Python users:**
```bash
cd d:\ChatBot
python server.py
# Visit: http://localhost:8000
```

**For Node.js users:**
```bash
cd d:\ChatBot
node server.js
# Visit: http://localhost:3000
```

**For simple access:**
```bash
# Just double-click start_chatbot.bat
```

## 🌟 Features Available via All Methods

✅ Interactive CEAT chatbot with real Sri Lankan data
✅ Product information (Fuelsmarrt, SecuraDrive, Zoom X3, etc.)
✅ Store locations and contact details
✅ Professional CEAT branding and responsive design
✅ Mobile-friendly interface
✅ Quick action buttons and detailed selections

## 📋 Server Status Check

### Check if server is running:
- **Browser**: Visit the URL and see if chatbot loads
- **Command**: `netstat -an | findstr :8000` (for Python)
- **Command**: `netstat -an | findstr :3000` (for Node.js)

---

**Need Help?** 
Contact CEAT Sri Lanka: +94 11 778 0380 | info@ceatsrilanka.com