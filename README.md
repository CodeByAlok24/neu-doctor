# 🩺 neu-doctor

**A Neutralinojs Environment Health Checker**

neu-doctor is a desktop application built with Neutralinojs that diagnoses and validates your Neutralinojs project environment setup. It performs comprehensive health checks to ensure all required dependencies, binaries, and configurations are properly installed and configured.

[![GitHub](https://img.shields.io/badge/GitHub-CodeByAlok24%2Fneu--doctor-blue?logo=github)](https://github.com/CodeByAlok24/neu-doctor)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-success)]()

---

## ✨ Features

- **🔍 7 Comprehensive Checks:**
  - `neu CLI` - Verify Neutralinojs CLI installation
  - `Node.js Version` - Check Node.js v18+ compatibility
  - `neutralino.config.json` - Validate project configuration
  - `Resources Folder` - Confirm resources structure
  - `Binary Files` - Check for Neutralino runtime binaries
  - `App Port` - Read configured development port
  - `System Resources` - Monitor RAM usage and kernel info

- **🎯 Project-Aware Scanning** - Check any Neutralinojs project, not just the app itself
- **📊 Color-Coded Results** - Easy-to-read status indicators (pass/warn/fail)
- **💡 Smart Suggestions** - Get actionable recommendations for issues
- **🎨 Modern UI** - GitHub dark theme with responsive design
- **⌨️ Path Input Control** - Manually select which project to diagnose
- **🔄 Auto-Detection** - Automatically find projects in parent directories

---

## 🛠️ Technology Stack

| Category       | Technology                                 |
| -------------- | ------------------------------------------ |
| **Framework**  | Neutralinojs v6.5.0                        |
| **Frontend**   | HTML5, CSS3, Vanilla JavaScript ES6+       |
| **Build Tool** | neu CLI (Neutralinojs command-line)        |
| **Runtime**    | Electron-like (lightweight native wrapper) |
| **Port**       | 6060 (development)                         |
| **OS Support** | Windows, macOS, Linux                      |

### Key Libraries & APIs Used:

- `Neutralino.os.execCommand()` - Execute shell commands
- `Neutralino.computer` - Get system information
- `Neutralino.app` - Application lifecycle management
- `LocalStorage API` - Persist user path selection

---

## 📋 Prerequisites

Before using neu-doctor, ensure you have:

- **Node.js** v18 or higher ([download](https://nodejs.org))
- **neu CLI** globally installed:
  ```bash
  npm install -g @neutralinojs/neu
  ```
- **A Neutralinojs Project** to diagnose

### Verify Installation:

```bash
node --version      # Should be v18+
neu --version       # Should show version info
```

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/CodeByAlok24/neu-doctor.git
cd neu-doctor
```

### 2. Install Dependencies

```bash
neu update    # Download Neutralino binaries
```

### 3. Run the Application

```bash
neu run       # Starts at http://localhost:6060
```

The application will open automatically in your default browser.

---

## 📖 How to Use

### Method 1: Auto-Detect Project

1. Click the **"Auto-Detect"** button
2. The app scans parent directories for Neutralinojs projects
3. Click **"Run Diagnostics"** to check the detected project

### Method 2: Manual Path Input

1. Enter a project path in the **"Project Folder Path"** field:
   - `../clipboard-manager/` - Check clipboard-manager
   - `../neutralinojs-cli/myapp/` - Check myapp project
   - `D:\path\to\project\` - Absolute path
2. Click **"Set Path"** button
3. Click **"Run Diagnostics"**

### Understanding Results

**Status Indicators:**

- ✅ **Pass (Green)** - Check passed, everything is configured
- ⚠️ **Warn (Yellow)** - Minor issue, functionality may be limited
- ❌ **Fail (Red)** - Critical issue, feature won't work

**Example Output:**

```
✅ neu CLI - Found version 6.5.0
❌ Node.js - v16.13 (too old — v18+ required)
✅ neutralino.config.json - Found in project
⚠️ Resources folder - Found but missing index.html
⚠️ Binary files - bin/ folder exists but no binaries found
✅ App Port - Configured port: 6060
✅ System Resources - RAM: 65% used
```

**💡 Suggestions Section:**

- Provides actionable recommendations for failed checks
- Includes links to documentation and installation guides
- Shows exact commands to fix issues

---

## 🏗️ Project Structure

```
neu-doctor/
├── resources/
│   ├── index.html           # Main UI
│   ├── styles.css           # GitHub dark theme styling
│   ├── favicon.ico          # App icon
│   └── js/
│       ├── main.js          # Core logic (7 health checks)
│       └── neutralino-stub.js  # Neutralino API stub
├── neutralino.config.json   # App configuration
├── LICENSE                  # MIT License
└── README.md               # This file
```

### Key Files Explained:

**`resources/index.html`**

- Responsive UI with path input controls
- Results display section
- Suggestions panel

**`resources/js/main.js`**

- All 7 diagnostic check functions
- Path resolution logic (relative → absolute)
- Shell command execution for cross-project scanning
- LocalStorage for persistent path memory

**`resources/styles.css`**

- GitHub dark theme (matching VS Code)
- Responsive design for different screen sizes
- Color-coded status indicators
- Accessible UI components

**`neutralino.config.json`**

- Application metadata and configuration
- Port configuration (6060)
- Allowed API permissions (file system, OS commands, etc.)
- CLI version specification (v6.5.0)

---

## 🔧 How It Works

### Architecture

```
User Input (Path)
       ↓
Path Resolution (relative → absolute)
       ↓
Shell Command Execution (PowerShell on Windows)
       ↓
JSON/Config Parsing
       ↓
Status Determination (pass/warn/fail)
       ↓
UI Display with Suggestions
```

### Check Implementation Details

#### 1. neu CLI Check

```bash
Execute: neu --version
Expected: Shows version number (6.5.0+)
Status: Pass if command succeeds
```

#### 2. Node.js Version Check

```bash
Execute: node --version
Parse: Extract major version
Status: Pass if ≥ v18, Warn if ≥ v16, Fail if < v16
```

#### 3. Config File Check

```bash
Execute: cd "${projectPath}" && Get-Content neutralino.config.json
Parse: Convert to JSON and extract applicationId
Status: Pass if valid JSON with required fields
```

#### 4. Resources Folder Check

```bash
Execute: Test-Path "${projectPath}/resources/index.html"
Status: Pass if index.html exists
```

#### 5. Binary Files Check

```bash
Execute: Get-ChildItem "${projectPath}/bin" -Filter 'neutralino*'
Status: Pass if ≥1 binary found, Warn if bin/ exists but empty
```

#### 6. App Port Check

```bash
Execute: Extract "port" from neutralino.config.json
Status: Pass if valid port found (default 6060)
```

#### 7. System Resources Check

```bash
APIs: Neutralino.computer.getKernelInfo() & getMemoryInfo()
Status: Pass if <80% RAM used, Warn if ≥80%
```

---

## 🤝 Contributing

We welcome contributions! Here's how to get involved:

### Types of Contributions

- 🐛 **Bug Reports** - Report issues via GitHub Issues
- ✨ **Feature Requests** - Suggest new checks or improvements
- 📝 **Documentation** - Improve README and comments
- 🔧 **Code Improvements** - Optimize checks or add new diagnostics
- 🎨 **UI/UX Enhancements** - Improve interface design

### Contributing Guidelines

#### 1. Fork & Clone

```bash
# Fork the repository on GitHub, then:
git clone https://github.com/YOUR_USERNAME/neu-doctor.git
cd neu-doctor
```

#### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
# Examples:
# feature/add-npm-check
# fix/path-resolution-issue
# docs/contributing-guide
```

#### 3. Make Your Changes

- Edit files in `resources/js/`, `resources/`, or configuration files
- Test thoroughly with `neu run`
- Follow existing code style and conventions

#### 4. Test Your Changes

```bash
# Start the app
neu run

# Test your diagnostic checks:
# 1. Enter a test project path
# 2. Click "Run Diagnostics"
# 3. Verify console output in DevTools (F12)
# 4. Check UI displays correct results
```

#### 5. Commit & Push

```bash
git add .
git commit -m "feat: add docker container check"
# or
git commit -m "fix: resolve path conversion issue"
# or
git commit -m "docs: update readme with examples"
```

**Commit Message Format:**

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Code formatting
- `refactor:` - Code restructuring
- `test:` - Test additions

#### 6. Push & Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with:

- Clear description of changes
- Screenshots if UI changes
- Testing steps
- Related issues/requests

### Code Style Guidelines

- **Variables:** Use camelCase (`projectPath`, `stdOut`)
- **Functions:** Use camelCase (`findProjectRoot()`, `checkConfigFile()`)
- **Comments:** Explain WHY, not WHAT
- **Error Handling:** Always use try-catch for async operations
- **Console Logging:** Use descriptive messages with context

### Adding New Checks

To add a new diagnostic check:

1. **Create Check Function** in `main.js`:

```javascript
// ✅ Check 8 — Your New Check
async function checkYourFeature() {
  try {
    const result = await Neutralino.os.execCommand(
      `cd "${projectPath}" && your-command-here`,
    );

    if (result.stdOut.includes("success")) {
      addCheck("pass", "✅", "Feature Name", "Success message");
    } else {
      addCheck("warn", "⚠️", "Feature Name", "Warning message");
    }
  } catch (e) {
    addCheck("fail", "❌", "Feature Name", "Error message");
    addSuggestion("How to fix", "Your fix command/link");
  }
}
```

2. **Add to runDoctor() Function:**

```javascript
await checkNeuVersion();
await checkNodeVersion();
await checkConfigFile();
await checkResourcesFolder();
await checkBinaryFiles();
await checkPortAvailability();
await checkSystemInfo();
await checkYourFeature(); // ← Add here
```

3. **Test Thoroughly:**

- Test on multiple projects
- Test edge cases (missing files, invalid configs)
- Check console for errors

4. **Document** in README under "7 Comprehensive Checks"

---

## 📋 Feature Roadmap

- [ ] Configuration file validator (deeper JSON schema checking)
- [ ] Plugin/Extension system analyzer
- [ ] Build process validation
- [ ] Dependency version checker
- [ ] Docker container detection
- [ ] Custom check definitions (user-defined diagnostics)
- [ ] Export results as JSON/HTML report
- [ ] Real-time monitoring dashboard
- [ ] Web-based version (no Neutralino)

---

## 🐛 Known Issues & Limitations

| Issue                                     | Status    | Workaround                                    |
| ----------------------------------------- | --------- | --------------------------------------------- |
| Relative paths must be from app directory | Known     | Use absolute paths like `D:\path\to\project\` |
| PowerShell commands only on Windows       | By Design | Cross-platform bash support planned           |
| Cannot modify project files               | By Design | Use neu-doctor for diagnosis only             |
| Limited to local projects                 | Planned   | Remote project checking in roadmap            |

---

## 📝 License

This project is licensed under the **MIT License** - see [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 Alok Kumar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 📞 Support & Contact

- **Issues:** Use [GitHub Issues](https://github.com/CodeByAlok24/neu-doctor/issues)
- **Discussions:** Use [GitHub Discussions](https://github.com/CodeByAlok24/neu-doctor/discussions)
- **Email:** CodeByAlok24@example.com (if applicable)
- **Author:** Alok Kumar

---

## 🙏 Acknowledgments

- **Neutralinojs Team** - For the lightweight framework
- **Contributors** - Everyone who reports issues and contributes code
- **Community** - For feedback and feature requests

---

## 📚 Learn More

- [Neutralinojs Documentation](https://docs.neutralino.js.org)
- [neu CLI Reference](https://github.com/neutralinojs/neutralinojs-cli)
- [Node.js Download](https://nodejs.org)
- [Contributing to Open Source](https://opensource.guide/how-to-contribute/)

---

**Made with ❤️ by the Neutralinojs Community**

Give us a ⭐ if you find neu-doctor helpful!
