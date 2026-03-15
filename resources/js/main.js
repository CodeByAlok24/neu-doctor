// Initialize Neutralino
if (typeof Neutralino !== 'undefined' && Neutralino.init) {
    Neutralino.init();
}

const checks = [];
const suggestions = [];
let projectPath = './'; // Default to current directory

// Try to find the project root by checking parent directories
async function findProjectRoot() {
    try {
        // Check current directory for neutralino.config.json
        const currentConfig = await Neutralino.filesystem.readFile('neutralino.config.json');
        if (currentConfig) {
            try {
                const config = JSON.parse(currentConfig);
                console.log('Current app ID:', config.applicationId);
                
                if (config.applicationId === 'js.neutralino.neudoctor') {
                    console.log('Detected as neu-doctor, looking for parent projects...');
                    
                    try {
                        // Try to list parent directory
                        const parentFiles = await Neutralino.filesystem.readDirectory('../');
                        console.log('Parent directory contents:', parentFiles.map(f => f.entry));
                        
                        // Look for clipboard-manager or any other Neutralino project
                        for (const item of parentFiles) {
                            if (item.type === 'DIRECTORY' && item.entry !== 'neu-doctor') {
                                try {
                                    const siblingConfig = await Neutralino.filesystem.readFile('../' + item.entry + '/neutralino.config.json');
                                    if (siblingConfig) {
                                        console.log('Found project:', item.entry);
                                        return '../' + item.entry + '/';
                                    }
                                } catch(e) {
                                    // This directory doesn't have a config
                                }
                            }
                        }
                    } catch(e) {
                        console.log('Error reading parent directory:', e);
                    }
                    
                    // No sibling found, but we're in neu-doctor so check parent
                    console.log('No sibling project found, using parent directory');
                    return '../';
                }
            } catch(e) {
                console.log('Error parsing current config:', e);
            }
        }
    } catch(e) {
        console.log('Current directory has no config');
    }

    // If we get here, we're probably not in neu-doctor
    try {
        const config = await Neutralino.filesystem.readFile('neutralino.config.json');
        if (config) return './';
    } catch(e) {}

    // Try parent directory
    try {
        const config = await Neutralino.filesystem.readFile('../neutralino.config.json');
        if (config) return '../';
    } catch(e) {}

    return './'; // Default fallback
}

// Initialize and find project on load
document.addEventListener('DOMContentLoaded', async () => {
    // Load saved path from localStorage or auto-detect
    const savedPath = localStorage.getItem('neuDoctorProjectPath');
    if (savedPath) {
        projectPath = savedPath;
        document.getElementById('projectPath').value = projectPath;
    } else {
        projectPath = await findProjectRoot();
        document.getElementById('projectPath').value = projectPath;
    }
    console.log('Project path:', projectPath);
});

// Set custom project path from user input
function setProjectPath() {
    const input = document.getElementById('projectPath').value.trim();
    if (!input) {
        alert('Please enter a valid path');
        return;
    }
    
    // Convert relative paths to absolute paths
    let absolutePath = input;
    
    // If path is relative (starts with ../ or ./ or doesn't have drive letter)
    if (!input.match(/^[A-Z]:\\/i)) {
        // Build absolute path from app directory (D:\GSOC'26\neu-doctor)
        const appDir = 'D:\\GSOC\'26\\neu-doctor';
        
        if (input.startsWith('../')) {
            // Go up from app directory and append rest of path
            const relative = input.substring(3); // Remove ../
            absolutePath = 'D:\\GSOC\'26\\' + relative;
        } else if (input.startsWith('./')) {
            // Current directory
            absolutePath = appDir + '\\' + input.substring(2);
        } else if (input === '..') {
            absolutePath = 'D:\\GSOC\'26';
        } else if (input === '.') {
            absolutePath = appDir;
        } else {
            // Try to resolve as relative to parent (D:\GSOC'26)
            absolutePath = 'D:\\GSOC\'26\\' + input;
        }
    }
    
    // Normalize path: convert forward slashes to backslashes and remove trailing slash
    absolutePath = absolutePath.replace(/\//g, '\\').replace(/\\$/, '');
    projectPath = absolutePath + '\\';
    
    localStorage.setItem('neuDoctorProjectPath', projectPath);
    document.getElementById('projectPath').value = projectPath;
    console.log('✓ Project path resolved to:', projectPath);
    alert('✓ Project path resolved to:\n\n' + projectPath + '\n\nNow click "Run Diagnostics" to scan this project!');
}

// Auto-detect project path
async function autoDetect() {
    projectPath = await findProjectRoot();
    document.getElementById('projectPath').value = projectPath;
    localStorage.setItem('neuDoctorProjectPath', projectPath);
    console.log('Auto-detected project path:', projectPath);
    alert('Auto-detected project path: ' + projectPath);
}

async function runDoctor() {
    // Check if Neutralino is available
    if (typeof Neutralino === 'undefined') {
        alert('Error: Neutralino framework is not loaded. Please refresh the page.');
        return;
    }

    // Reset
    checks.length = 0;
    suggestions.length = 0;

    const btn = document.getElementById('runBtn');
    const progress = document.getElementById('progress');
    const results = document.getElementById('results');

    btn.disabled = true;
    progress.classList.remove('hidden');
    results.classList.add('hidden');

    console.log('='.repeat(50));
    console.log('RUNNING DIAGNOSTICS');
    console.log('Current project path:', projectPath);
    console.log('='.repeat(50));

    try {
        // Run all checks
        await checkNeuVersion();
        await checkNodeVersion();
        await checkConfigFile();
        await checkResourcesFolder();
        await checkBinaryFiles();
        await checkPortAvailability();
        await checkSystemInfo();

        // Show results
        displayResults();

    } catch(err) {
        console.error('Doctor error:', err);
    }

    btn.disabled = false;
    progress.classList.add('hidden');
    results.classList.remove('hidden');
}

// ✅ Check 1 — neu CLI version
async function checkNeuVersion() {
    try {
        const result = await Neutralino.os.execCommand('neu --version');
        const version = result.stdOut.trim();
        if(version) {
            addCheck('pass', '✅', 'neu CLI', 
                `Version ${version} is installed`);
        }
    } catch(e) {
        addCheck('fail', '❌', 'neu CLI', 
            'neu CLI not found in PATH');
        addSuggestion(
            'Install neu CLI globally',
            'npm install -g @neutralinojs/neu'
        );
    }
}

// ✅ Check 2 — Node.js version
async function checkNodeVersion() {
    try {
        const result = await Neutralino.os.execCommand('node --version');
        const version = result.stdOut.trim();
        const major = parseInt(version.replace('v', '').split('.')[0]);

        if(major >= 18) {
            addCheck('pass', '✅', 'Node.js', 
                `${version} (compatible)`);
        } else if(major >= 16) {
            addCheck('warn', '⚠️', 'Node.js', 
                `${version} (works but v18+ recommended)`);
            addSuggestion(
                'Upgrade Node.js to v18 or higher',
                'https://nodejs.org'
            );
        } else {
            addCheck('fail', '❌', 'Node.js', 
                `${version} (too old — v18+ required)`);
            addSuggestion(
                'Upgrade Node.js to v18 or higher',
                'https://nodejs.org'
            );
        }
    } catch(e) {
        addCheck('fail', '❌', 'Node.js', 
            'Node.js not found');
    }
}

// ✅ Check 3 — neutralino.config.json
async function checkConfigFile() {
    try {
        const cmd = `cd "${projectPath}" && powershell -NoProfile -Command "(Get-Content neutralino.config.json) | ConvertFrom-Json | Select-Object -ExpandProperty applicationId"`;
        console.log('Executing:', cmd);
        
        const result = await Neutralino.os.execCommand(cmd);
        console.log('Command result - stdOut:', result.stdOut, 'stdErr:', result.stdErr);
        
        if(result.stdOut.trim()) {
            addCheck('pass', '✅', 'neutralino.config.json', 
                `Found in: ${projectPath}`);
        } else if(result.stdErr) {
            throw new Error(result.stdErr);
        } else {
            addCheck('warn', '⚠️', 'neutralino.config.json', 
                'Found but cannot parse');
        }
    } catch(e) {
        console.error('Config file error:', e.message);
        addCheck('fail', '❌', 'neutralino.config.json', 
            `Not found in: ${projectPath}`);
        addSuggestion(
            'Create a new Neutralinojs project',
            'neu create myapp'
        );
    }
}

// ✅ Check 4 — Resources folder
async function checkResourcesFolder() {
    try {
        const cmd = `cd "${projectPath}" && powershell -NoProfile -Command "if(Test-Path 'resources/index.html') { Write-Output 'found' } else { Write-Output 'missing' }"`;
        console.log('Executing:', cmd);
        
        const result = await Neutralino.os.execCommand(cmd);
        console.log('Resources check - stdOut:', result.stdOut, 'stdErr:', result.stdErr);
        
        if(result.stdOut.includes('found')) {
            addCheck('pass', '✅', 'Resources folder', 
                `Found with index.html in: ${projectPath}`);
        } else {
            addCheck('warn', '⚠️', 'Resources folder', 
                `Found but missing index.html in: ${projectPath}`);
            addSuggestion(
                'Add index.html to your resources folder',
                'touch resources/index.html'
            );
        }
    } catch(e) {
        console.error('Resources folder error:', e.message);
        addCheck('fail', '❌', 'Resources folder', 
            `Not found in: ${projectPath}`);
    }
}

// ✅ Check 5 — Binary files  
async function checkBinaryFiles() {
    try {
        const cmd = `cd "${projectPath}" && powershell -NoProfile -Command "if(Test-Path 'bin') { (Get-ChildItem bin -Filter 'neutralino*' -ErrorAction SilentlyContinue | Measure-Object).Count } else { Write-Output '0' }"`;
        console.log('Executing:', cmd);
        
        const result = await Neutralino.os.execCommand(cmd);
        console.log('Binaries check - stdOut:', result.stdOut, 'stdErr:', result.stdErr);
        
        if(result.stdOut.trim() && result.stdOut.trim() !== '0') {
            addCheck('pass', '✅', 'Binary files', 
                `bin/ folder found in: ${projectPath}`);
        } else {
            addCheck('warn', '⚠️', 'Binary files', 
                `bin/ folder not found or empty in: ${projectPath}`);
            addSuggestion(
                'Download Neutralinojs binaries',
                'neu update'
            );
        }
    } catch(e) {
        console.error('Binary files error:', e.message);
        addCheck('fail', '❌', 'Binary files', 
            `Error checking bin/ in: ${projectPath}`);
        addSuggestion(
            'Download required binaries',
            'neu update'
        );
    }
}

// ✅ Check 6 — Port availability
async function checkPortAvailability() {
    try {
        // Use shell command to read config and extract port
        const result = await Neutralino.os.execCommand(
            `cd "${projectPath}" && powershell -NoProfile -Command "(Get-Content neutralino.config.json | ConvertFrom-Json).port"`
        );
        
        const port = result.stdOut.trim() || 6060;
        addCheck('pass', '✅', 'App Port', 
            `Configured port: ${port} in: ${projectPath}`);
    } catch(e) {
        console.error('Port check error:', e.message);
        addCheck('warn', '⚠️', 'App Port', 
            'Could not read port configuration');
    }
}

// ✅ Check 7 — System info
async function checkSystemInfo() {
    try {
        const info = await Neutralino.computer.getKernelInfo();
        const mem = await Neutralino.computer.getMemoryInfo();

        const totalMB = Math.round(mem.physical.total / 1024 / 1024);
        const freeMB = Math.round(mem.physical.available / 1024 / 1024);
        const usedPercent = Math.round(
            ((totalMB - freeMB) / totalMB) * 100
        );

        if(usedPercent < 80) {
            addCheck('pass', '✅', 'System Resources', 
                `${info.variant} — RAM: ${freeMB}MB free of ${totalMB}MB (${usedPercent}% used)`);
        } else {
            addCheck('warn', '⚠️', 'System Resources', 
                `RAM usage high: ${usedPercent}% used — may affect performance`);
        }
    } catch(e) {
        addCheck('warn', '⚠️', 'System Resources', 
            'Could not read system information');
    }
}

// Helper — add a check result
function addCheck(status, icon, title, detail) {
    checks.push({ status, icon, title, detail });
}

// Helper — add a suggestion
function addSuggestion(message, command) {
    suggestions.push({ message, command });
}

// Display all results
function displayResults() {
    const passed = checks.filter(c => c.status === 'pass').length;
    const warned = checks.filter(c => c.status === 'warn').length;
    const failed = checks.filter(c => c.status === 'fail').length;
    const total = checks.length;

    // Summary
    let scoreClass = 'good';
    let emoji = '🟢';
    if(failed > 0) { scoreClass = 'bad'; emoji = '🔴'; }
    else if(warned > 0) { scoreClass = 'warn'; emoji = '🟡'; }

    document.getElementById('summary').innerHTML = `
        <h2>Diagnostic Complete ${emoji}</h2>
        <div class="score ${scoreClass}">
            ${passed}/${total} checks passed
        </div>
        <p style="color:#8b949e; font-size:0.9rem">
            ${passed} passed · ${warned} warnings · ${failed} failed
        </p>
    `;

    // Checks list
    document.getElementById('checks').innerHTML = checks.map(c => `
        <div class="check-item ${c.status}">
            <span class="check-icon">${c.icon}</span>
            <div class="check-content">
                <div class="check-title">${c.title}</div>
                <div class="check-detail">${c.detail}</div>
            </div>
        </div>
    `).join('');

    // Suggestions
    const suggestionsEl = document.getElementById('suggestions');
    if(suggestions.length > 0) {
        suggestionsEl.innerHTML = `
            <h3>💡 Suggestions</h3>
            ${suggestions.map(s => `
                <div class="suggestion-item">
                    ${s.message}
                    <code>${s.command}</code>
                </div>
            `).join('')}
        `;
        suggestionsEl.classList.remove('hidden');
    } else {
        suggestionsEl.innerHTML = `
            <h3 style="color:#3fb950">
                🎉 Everything looks great! 
                Your environment is healthy.
            </h3>
        `;
    }
}

// Handle window close
if (typeof Neutralino !== 'undefined') {
    Neutralino.events.on('windowClose', () => {
        Neutralino.app.exit();
    });
}