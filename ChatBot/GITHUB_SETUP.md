# 🚀 GitHub Upload Guide for CEAT Sri Lanka ChatBot

## 📋 Prerequisites

1. **GitHub Account**: Create account at [github.com](https://github.com)
2. **Git Installed**: Download from [git-scm.com](https://git-scm.com/)
3. **Command Line Access**: Git Bash, PowerShell, or Command Prompt

## 🔧 Step-by-Step Upload Process

### **Step 1: Create GitHub Repository**

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Fill in repository details:
   - **Repository name**: `ceat-srilanka-chatbot`
   - **Description**: `Interactive chatbot for CEAT Tyres Sri Lanka with comprehensive product information and customer support`
   - **Visibility**: Choose Public or Private
   - **✅ Check**: "Add a README file" (we'll overwrite it)
   - **✅ Check**: "Add .gitignore" → Choose "Node"
   - **✅ Check**: "Choose a license" → Choose "MIT License"
4. Click **"Create repository"**

### **Step 2: Prepare Local Repository**

Open Command Prompt/PowerShell in your ChatBot folder (`d:\ChatBot\`) and run:

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Make initial commit
git commit -m "Initial commit: CEAT Sri Lanka ChatBot with interactive features"

# Add your GitHub repository as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/ceat-srilanka-chatbot.git

# Push to GitHub
git push -u origin main
```

### **Step 3: Verify Upload**

1. Go to your GitHub repository
2. Check that all files are uploaded:
   - ✅ index.html
   - ✅ styles.css  
   - ✅ script.js
   - ✅ All server files (server.js, server.py, powershell_server.ps1)
   - ✅ Documentation files (README.md, ACCESS_GUIDE.md, etc.)
   - ✅ Batch files for Windows
   - ✅ package.json and .gitignore

## 🌐 Enable GitHub Pages (Free Hosting)

### **Method 1: Via GitHub Website**
1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Scroll down to **"Pages"** section
4. Under **"Source"**, select **"Deploy from a branch"**
5. Choose **"main"** branch and **"/ (root)"** folder
6. Click **"Save"**
7. Your chatbot will be live at: `https://YOUR_USERNAME.github.io/ceat-srilanka-chatbot`

### **Method 2: Via Actions (Advanced)**
GitHub will automatically detect the HTML file and deploy it.

## 🔗 Get Your Live Links

After deployment, your chatbot will be accessible at:

### **🌍 Public Access URLs:**
- **GitHub Pages**: `https://YOUR_USERNAME.github.io/ceat-srilanka-chatbot`
- **Repository**: `https://github.com/YOUR_USERNAME/ceat-srilanka-chatbot`

### **📱 Share Links:**
- Send the GitHub Pages URL to anyone
- Works on mobile, tablet, desktop
- No server setup required for visitors
- Professional, fast loading

## 📝 Repository Management Commands

### **Update Repository (Future Changes)**
```bash
# After making changes to your chatbot
git add .
git commit -m "Description of changes made"
git push origin main
```

### **Clone Repository (Download to Another Computer)**
```bash
git clone https://github.com/YOUR_USERNAME/ceat-srilanka-chatbot.git
cd ceat-srilanka-chatbot
```

### **Check Repository Status**
```bash
git status
git log --oneline
```

## 🎯 Repository Features to Enable

### **1. Issues Tab**
- Enable for bug reports and feature requests
- Go to Settings → General → Features → ✅ Issues

### **2. Wiki**
- Enable for detailed documentation
- Go to Settings → General → Features → ✅ Wiki

### **3. Discussions**
- Enable for community discussions
- Go to Settings → General → Features → ✅ Discussions

### **4. Repository Topics**
- Add relevant tags: `chatbot`, `ceat`, `sri-lanka`, `javascript`, `responsive`
- Go to main repository page → Click gear icon next to "About"

## 📊 Repository Statistics

After upload, you'll see:
- **📈 Commits**: Track all changes
- **🌟 Stars**: People who like your project  
- **🍴 Forks**: People who copy your project
- **👁️ Watchers**: People following updates
- **📊 Insights**: Visitor analytics

## 🔧 Troubleshooting

### **Authentication Issues**
```bash
# Use personal access token instead of password
# Go to GitHub → Settings → Developer settings → Personal access tokens
```

### **Large File Issues**
```bash
# Remove large files from git tracking
git rm --cached filename
echo "filename" >> .gitignore
git commit -m "Remove large file"
```

### **Branch Issues**
```bash
# If main branch doesn't exist, create it
git branch -M main
git push -u origin main
```

## 🎉 Success Checklist

After completing the upload:

- ✅ Repository created on GitHub
- ✅ All files uploaded successfully
- ✅ GitHub Pages enabled
- ✅ Live chatbot accessible via public URL
- ✅ Repository properly documented
- ✅ License and gitignore configured
- ✅ Ready for sharing and collaboration

## 📞 Support

If you encounter issues:
1. **GitHub Documentation**: [docs.github.com](https://docs.github.com)
2. **Git Tutorial**: [git-scm.com/docs/gittutorial](https://git-scm.com/docs/gittutorial)
3. **CEAT Contact**: info@ceatsrilanka.com

---

**🎊 Congratulations!** Your CEAT Sri Lanka ChatBot is now live on GitHub and accessible worldwide!