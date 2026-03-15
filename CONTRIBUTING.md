# 🤝 Contributing to neu-doctor

Thank you for your interest in contributing to neu-doctor! This document provides guidelines and instructions for contributing to the project.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Testing Guide](#testing-guide)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Message Format](#commit-message-format)
- [Project Structure](#project-structure)
- [FAQ](#faq)

---

## 💻 Code of Conduct

We are committed to providing a welcoming and inspiring community for all. Please read and follow our Code of Conduct:

- ✅ Be respectful and inclusive
- ✅ Use welcoming and inclusive language
- ✅ Focus on constructive criticism
- ✅ Report inappropriate behavior to maintainers

**Unacceptable behavior:** Harassment, discrimination, hate speech, or any form of abuse.

---

## 🚀 Getting Started

### Prerequisites

You'll need:

- **Git** - For version control
- **Node.js v18+** - JavaScript runtime
- **neu CLI** - Neutralinojs build tool
- **PowerShell** (Windows) or Bash (Mac/Linux)
- **Code Editor** - VS Code recommended

### Quick Setup

```bash
# 1. Fork the repository on GitHub
# (Click "Fork" button on https://github.com/CodeByAlok24/neu-doctor)

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/neu-doctor.git
cd neu-doctor

# 3. Add upstream remote
git remote add upstream https://github.com/CodeByAlok24/neu-doctor.git

# 4. Download binaries
neu update

# 5. Run the app
neu run

# 6. Open browser to http://localhost:6060
```

---

## 🛠️ Development Setup

### Project Structure

```
neu-doctor/
├── resources/
│   ├── index.html              # Main HTML - UI structure
│   ├── styles.css              # Styling - GitHub dark theme
│   ├── favicon.ico             # App icon
│   └── js/
│       ├── main.js             # MAIN FILE - All logic here
│       └── neutralino-stub.js   # Neutralino API provider
├── bin/                        # Build output (auto-generated)
├── neutralino.config.json      # App configuration
├── package.json               # Metadata
├── LICENSE                     # MIT License
├── README.md                   # User documentation
└── CONTRIBUTING.md            # This file
```

### Important Files

| File                     | Purpose                 | Edit?     |
| ------------------------ | ----------------------- | --------- |
| `resources/js/main.js`   | ✨ All diagnostic logic | ✅ Yes    |
| `resources/index.html`   | 🎨 UI structure         | ✅ Yes    |
| `resources/styles.css`   | 💄 Styling              | ✅ Yes    |
| `neutralino.config.json` | ⚙️ App config           | ⚠️ Rarely |
| `bin/`                   | 🔧 Build output         | ❌ No     |

---

## ✏️ Making Changes

### 1. Create a Feature Branch

```bash
# Update your local master first
git fetch upstream
git rebase upstream/master

# Create feature branch
git checkout -b feature/my-feature
```

**Branch naming conventions:**

```
feature/add-docker-check        # New feature
fix/path-resolution-bug         # Bug fix
docs/improve-readme             # Documentation
refactor/simplify-checks        # Code refactoring
style/prettier-formatting       # Code style
test/add-check-tests           # Tests
```

### 2. Make Your Code Changes

#### Example: Adding a New Diagnostic Check

**Step 1: Add the Check Function in `main.js`**

```javascript
// ✅ Check 8 — Docker Installation (Example)
async function checkDockerInstallation() {
  try {
    // Execute docker --version command
    const result = await Neutralino.os.execCommand("docker --version");

    if (result.stdOut) {
      // Extract version from output
      const version = result.stdOut.trim();
      addCheck("pass", "✅", "Docker", `Installed - ${version}`);
    } else if (result.stdErr) {
      throw new Error(result.stdErr);
    }
  } catch (e) {
    console.error("Docker check error:", e.message);
    addCheck("warn", "⚠️", "Docker", "Not installed (optional)");
    addSuggestion(
      "Install Docker for containerization",
      "https://www.docker.com/get-started",
    );
  }
}
```

**Step 2: Add the Call in `runDoctor()` Function**

```javascript
async function runDoctor() {
  // ... existing code ...

  try {
    // Run all checks
    await checkNeuVersion();
    await checkNodeVersion();
    await checkConfigFile();
    await checkResourcesFolder();
    await checkBinaryFiles();
    await checkPortAvailability();
    await checkSystemInfo();
    await checkDockerInstallation(); // ← ADD HERE

    displayResults();
  } catch (err) {
    console.error("Doctor error:", err);
  }
}
```

**Step 3: Update README.md**

Add to "7 Comprehensive Checks" section:

```markdown
- `Docker Installation` - Check if Docker is installed (optional)
```

### 3. Test Your Changes

```bash
# Restart the app to load new code
neu run

# Open DevTools (F12 → Console)
# Run diagnostics and check console logs
```

---

## 🧪 Testing Guide

### Manual Testing Steps

#### 1. Test with Different Projects

```bash
# Test path 1: clipboard-manager
Input: ../clipboard-manager/
Expected: Shows clipboard-manager configs

# Test path 2: myapp
Input: ../neutralinojs-cli/myapp/
Expected: Shows myapp configs

# Test path 3: Current (neu-doctor)
Input: ./
Expected: Shows neu-doctor's own config
```

#### 2. Test Auto-Detection

- Click **"Auto-Detect"** button
- Should find a valid project in parent directory
- Console should log: `Auto-detected project path: ...`

#### 3. Test Error Scenarios

```bash
# Invalid path
Input: /nonexistent/path/
Expected: All checks fail gracefully

# Missing config
Input: ../some-folder-without-config/
Expected: Config check fails, others run

# Permission denied (simulate)
# Run diagnostics from restricted folder
Expected: Graceful error handling
```

#### 4. Check Console Output

Open DevTools (F12) and verify:

- ✅ No JavaScript errors (red X icons)
- ✅ Console logs show command execution
- ✅ Correct paths in command logs
- ✅ Proper error messages when checks fail

### Testing Checklist

- [ ] New feature works on Windows (primary platform)
- [ ] New feature works on macOS/Linux if applicable
- [ ] Console shows no errors
- [ ] UI displays all results correctly
- [ ] Suggestions are helpful and accurate
- [ ] Error handling works for edge cases
- [ ] No performance degradation
- [ ] Styling looks good (light/dark modes if tested)

---

## 🔄 Pull Request Process

### Before Creating a PR

1. **Update your branch with latest changes:**

   ```bash
   git fetch upstream
   git rebase upstream/master
   ```

2. **Test everything thoroughly:**
   - Run `neu run` and test manually
   - Check console for errors (F12)
   - Test on actual Neutralinojs projects

3. **Commit with clear messages:**
   ```bash
   git add .
   git commit -m "feat: add docker installation check"
   ```

### Creating a PR

1. **Push your branch:**

   ```bash
   git push origin feature/my-feature
   ```

2. **Go to GitHub and create Pull Request:**
   - Title: Clear description of changes
   - Description: Detailed explanation of what and why
   - Include: Screenshots if UI changes

### PR Description Template

```markdown
## Description

Brief explanation of what this PR does.

## Type of Change

- [ ] New Feature
- [ ] Bug Fix
- [ ] Documentation
- [ ] Performance Improvement

## Related Issues

Closes #123

## Testing Done

- [x] Tested on Windows
- [x] Tested with clipboard-manager project
- [x] Checked console for errors

## Screenshots (if applicable)

[Add screenshots of UI changes]

## Checklist

- [x] Code follows project style
- [x] No console errors
- [x] Tests pass
- [x] README updated if needed
```

### PR Review Process

- ✅ **Automatic Checks** - Code formatting, basic validation
- 👀 **Maintainer Review** - Code quality, functionality
- 💬 **Feedback** - Comments on changes
- ✏️ **Revisions** - Make requested changes
- ✅ **Approval** - PR gets approved
- 🚀 **Merge** - PR is merged to master

---

## 📐 Coding Standards

### JavaScript/ES6+ Guidelines

**Variable Naming:**

```javascript
✅ Good
const projectPath = './project/';
let currentCheck = 'config-file';
const MAX_PATH_LENGTH = 260;

❌ Avoid
const pp = './project/';
let current_check = 'config-file';
const max = 260;
```

**Function Naming:**

```javascript
✅ Good
async function checkConfigFile() { }
function getProjectPath(input) { }
function displayResults() { }

❌ Avoid
async function check_config() { }
function GP(input) { }
function show() { }
```

**Comments:**

```javascript
✅ Good - Explains WHY, not WHAT
// Convert relative paths to absolute to work with PowerShell subprocesses
if (!input.match(/^[A-Z]:\\/i)) {
    absolutePath = 'D:\\GSOC\'26\\' + input;
}

❌ Avoid - Stating the obvious
// Loop through files
for (const file of files) { }
```

**Error Handling:**

```javascript
✅ Good - Proper error handling
try {
    const result = await Neutralino.os.execCommand(cmd);
    if (result.stdErr) throw new Error(result.stdErr);
    return result.stdOut;
} catch(e) {
    console.error('Command execution failed:', e.message);
    addCheck('fail', '❌', 'Check Name', 'Error message');
}

❌ Avoid - Ignoring errors
try {
    const result = await Neutralino.os.execCommand(cmd);
    return result.stdOut;
} catch(e) { }  // Silent fail!
```

### CSS Guidelines

```css
/* ✅ Good - Readable, organized */
.path-section {
  background: #161b22;
  border: 1px solid #21262d;
  border-radius: 8px;
  padding: 15px;
  display: flex;
  gap: 10px;
}

.path-section input:focus {
  outline: none;
  border-color: #58a6ff;
  box-shadow: 0 0 0 3px rgba(88, 166, 255, 0.1);
}

/* ❌ Avoid - Unclear, unorganized */
.sec {
  background: #161b22;
}
.sec i {
  border: 1px solid #21262d;
}
```

### HTML Guidelines

```html
<!-- ✅ Good - Semantic, accessible -->
<div class="path-section">
  <label for="projectPath">Project Folder Path:</label>
  <input
    type="text"
    id="projectPath"
    placeholder="e.g., ../clipboard-manager/"
    aria-label="Project folder path input"
  />
  <button onclick="setProjectPath()" role="button">Set Path</button>
</div>

<!-- ❌ Avoid - Non-semantic, not accessible -->
<div>
  <span>Path:</span>
  <input />
  <button onclick="set()">OK</button>
</div>
```

---

## 📝 Commit Message Format

Use conventional commits for clear git history:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code formatting (no logic change)
- `refactor` - Code restructuring (no feature change)
- `perf` - Performance improvement
- `test` - Adding tests
- `chore` - Build, dependencies, etc.

### Examples

```bash
# Good commit messages
git commit -m "feat(checks): add docker installation check"
git commit -m "fix(paths): resolve relative path conversion issue"
git commit -m "docs(readme): add contributing section"
git commit -m "refactor(main): simplify check function logic"
git commit -m "style: format code in main.js"
git commit -m "perf: optimize command execution performance"
```

---

## 📦 Project Architecture

### Data Flow

```
User Input (Path Selection)
    ↓
setProjectPath() / autoDetect()
    ↓
Path Validation & Conversion
    ↓
localStorage Save
    ↓
UI Update
    ↓
User clicks "Run Diagnostics"
    ↓
runDoctor() - Orchestrator
    ↓
Individual Check Functions
    ├── checkNeuVersion()
    ├── checkNodeVersion()
    ├── checkConfigFile()
    ├── checkResourcesFolder()
    ├── checkBinaryFiles()
    ├── checkPortAvailability()
    └── checkSystemInfo()
    ↓
addCheck() - Add result to array
    ↓
displayResults() - Render UI
    ↓
User Sees Results & Suggestions
```

### Key Functions

| Function            | Purpose                  | Async? |
| ------------------- | ------------------------ | ------ |
| `findProjectRoot()` | Auto-detect projects     | ✅     |
| `setProjectPath()`  | Manual path input        | ❌     |
| `runDoctor()`       | Main diagnostic workflow | ✅     |
| `checkXXX()`        | Individual checks        | ✅     |
| `addCheck()`        | Record check result      | ❌     |
| `displayResults()`  | Render to UI             | ❌     |
| `autoDetect()`      | Auto-find projects       | ✅     |

---

## ❓ FAQ

### Q: How do I add a new diagnostic check?

**A:** See the "Adding a New Diagnostic Check" section in MAKING CHANGES. Key steps:

1. Create `checkMyFeature()` function
2. Add call to `runDoctor()`
3. Update README
4. Test thoroughly

### Q: What if my code changes don't show up?

**A:** The app caches resources. Try:

- Hard refresh browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Restart app: Stop `neu run` and run it again
- Clear localStorage: DevTools → Application → Clear All

### Q: How do I test on different projects?

**A:** Use the path input field:

```
../clipboard-manager/          # Test on clipboard-manager
../neutralinojs-cli/myapp/     # Test on myapp
./                             # Test on neu-doctor itself
```

### Q: Can I test on macOS/Linux even if I use Windows?

**A:** The framework is cross-platform, but shell commands differ:

- **Windows:** PowerShell with `powershell -NoProfile -Command "..."`
- **macOS/Linux:** Bash with `bash -c "..."`

You may need to add platform detection:

```javascript
const isWindows = navigator.platform.includes("Win");
const cmd = isWindows ? "powershell ..." : "bash ...";
```

### Q: What files shouldn't I modify?

**A:** Generally avoid modifying:

- `bin/` folder - Build outputs
- `neutralino.conf.json` - Already configured correctly
- Lock files - Generated automatically

### Q: How long does review typically take?

**A:** Usually 1-3 days for maintainer review. We may:

- Ask for clarifications
- Request changes
- Suggest optimizations
- Approve and merge

### Q: Can I add dependencies/npm packages?

**A:** Preferably not! Neutralinojs works best with minimal dependencies. If needed:

1. Discuss in an Issue first
2. Explain why it's necessary
3. Choose lightweight libraries

---

## 🎓 Learning Resources

### Neutralinojs

- [Official Documentation](https://docs.neutralino.js.org)
- [API Reference](https://neutralino.js.org/api/overview)
- [Samples & Examples](https://github.com/neutralinojs)

### Git & GitHub

- [Git Handbook](https://guides.github.com/introduction/git-handbook/)
- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [Pro Git Book](https://git-scm.com/book/en/v2)

### JavaScript

- [MDN Web Docs](https://developer.mozilla.org/)
- [ES6+ Features](https://es6.io/)
- [Async/Await Guide](https://javascript.info/async-await)

---

## 🙏 Thank You!

Thank you for contributing to neu-doctor! Your efforts help make this tool better for developers using Neutralinojs.

**Questions?** Open an Issue on [GitHub](https://github.com/CodeByAlok24/neu-doctor/issues)

---

**Happy Contributing! 🚀**
