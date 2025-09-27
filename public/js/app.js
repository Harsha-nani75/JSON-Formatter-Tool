/**
 * JSON Formatter Tool - Client-side JavaScript
 * Handles user interactions and API communication
 */

class JsonFormatter {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.loadSampleData();
    }

    initializeElements() {
        // Input elements
        this.inputJson = document.getElementById('inputJson');
        this.outputJson = document.getElementById('outputJson');
        this.indentSize = document.getElementById('indentSize');
        
        // Buttons
        this.formatBtn = document.getElementById('formatBtn');
        this.validateBtn = document.getElementById('validateBtn');
        this.minifyBtn = document.getElementById('minifyBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.sampleBtn = document.getElementById('sampleBtn');
        this.pasteBtn = document.getElementById('pasteBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        
        // Messages and overlays
        this.inputError = document.getElementById('inputError');
        this.outputInfo = document.getElementById('outputInfo');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.toast = document.getElementById('toast');
        this.statsSection = document.getElementById('statsSection');
        this.statsGrid = document.getElementById('statsGrid');
    }

    bindEvents() {
        // Main action buttons
        this.formatBtn.addEventListener('click', () => this.formatJson());
        this.validateBtn.addEventListener('click', () => this.validateJson());
        this.minifyBtn.addEventListener('click', () => this.minifyJson());
        
        // Utility buttons
        this.clearBtn.addEventListener('click', () => this.clearInput());
        this.sampleBtn.addEventListener('click', () => this.loadSampleData());
        this.pasteBtn.addEventListener('click', () => this.pasteFromClipboard());
        this.copyBtn.addEventListener('click', () => this.copyToClipboard());
        this.downloadBtn.addEventListener('click', () => this.downloadJson());
        
        // Input events
        this.inputJson.addEventListener('input', () => this.clearMessages());
        this.inputJson.addEventListener('paste', () => this.clearMessages());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    async formatJson() {
        const jsonData = this.inputJson.value.trim();
        
        if (!jsonData) {
            this.showInputError('Please enter JSON data to format');
            return;
        }

        this.showLoading(true);
        
        try {
            const response = await fetch('/api/format', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    jsonData: jsonData,
                    indentSize: parseInt(this.indentSize.value)
                })
            });

            const result = await response.json();
            
            if (result.success) {
                this.outputJson.value = result.formatted;
                this.showOutputInfo('JSON formatted successfully!');
                this.enableOutputActions();
                this.clearInputError();
            } else {
                this.showInputError(`Format Error: ${result.error}`);
                if (result.line) {
                    this.showInputError(`Format Error: ${result.error} (Line ${result.line})`);
                }
            }
        } catch (error) {
            this.showToast('Error formatting JSON: ' + error.message, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async validateJson() {
        const jsonData = this.inputJson.value.trim();
        
        if (!jsonData) {
            this.showInputError('Please enter JSON data to validate');
            return;
        }

        this.showLoading(true);
        
        try {
            const response = await fetch('/api/validate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ jsonData: jsonData })
            });

            const result = await response.json();
            
            if (result.valid) {
                this.showToast('✅ JSON is valid!', 'success');
                this.clearInputError();
            } else {
                this.showInputError(`Validation Error: ${result.error}`);
                if (result.line) {
                    this.showInputError(`Validation Error: ${result.error} (Line ${result.line})`);
                }
            }
        } catch (error) {
            this.showToast('Error validating JSON: ' + error.message, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async minifyJson() {
        const jsonData = this.inputJson.value.trim();
        
        if (!jsonData) {
            this.showInputError('Please enter JSON data to minify');
            return;
        }

        this.showLoading(true);
        
        try {
            const response = await fetch('/api/minify', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ jsonData: jsonData })
            });

            const result = await response.json();
            
            if (result.success) {
                this.outputJson.value = result.minified;
                this.showOutputInfo(`JSON minified successfully! Size reduced by ${result.sizeReduction.percentage}% (${result.sizeReduction.bytes} bytes)`);
                this.enableOutputActions();
                this.clearInputError();
            } else {
                this.showInputError(`Minify Error: ${result.error}`);
                if (result.line) {
                    this.showInputError(`Minify Error: ${result.error} (Line ${result.line})`);
                }
            }
        } catch (error) {
            this.showToast('Error minifying JSON: ' + error.message, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    clearInput() {
        this.inputJson.value = '';
        this.outputJson.value = '';
        this.clearMessages();
        this.disableOutputActions();
        this.hideStats();
    }

    loadSampleData() {
        const sampleJson = {
            "name": "John Doe",
            "age": 30,
            "email": "john.doe@example.com",
            "address": {
                "street": "123 Main St",
                "city": "New York",
                "state": "NY",
                "zipCode": "10001"
            },
            "hobbies": ["reading", "coding", "hiking"],
            "isActive": true,
            "lastLogin": "2024-01-15T10:30:00Z",
            "preferences": {
                "theme": "dark",
                "notifications": {
                    "email": true,
                    "push": false,
                    "sms": true
                }
            },
            "metadata": {
                "createdAt": "2024-01-01T00:00:00Z",
                "updatedAt": "2024-01-15T10:30:00Z",
                "version": "1.0.0"
            }
        };
        
        this.inputJson.value = JSON.stringify(sampleJson, null, 2);
        this.clearMessages();
    }

    async pasteFromClipboard() {
        try {
            const text = await navigator.clipboard.readText();
            this.inputJson.value = text;
            this.clearMessages();
        } catch (error) {
            this.showToast('Unable to access clipboard. Please paste manually.', 'warning');
        }
    }

    async copyToClipboard() {
        const outputText = this.outputJson.value;
        
        if (!outputText) {
            this.showToast('No output to copy', 'warning');
            return;
        }

        try {
            await navigator.clipboard.writeText(outputText);
            this.showToast('Copied to clipboard!', 'success');
        } catch (error) {
            this.showToast('Unable to copy to clipboard', 'error');
        }
    }

    downloadJson() {
        const outputText = this.outputJson.value;
        
        if (!outputText) {
            this.showToast('No output to download', 'warning');
            return;
        }

        const blob = new Blob([outputText], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'formatted.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showToast('File downloaded!', 'success');
    }

    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + Enter to format
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            this.formatJson();
        }
        
        // Ctrl/Cmd + Shift + V to paste
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'V') {
            e.preventDefault();
            this.pasteFromClipboard();
        }
        
        // Ctrl/Cmd + Shift + C to copy
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
            e.preventDefault();
            this.copyToClipboard();
        }
    }

    showLoading(show) {
        if (show) {
            this.loadingOverlay.classList.add('show');
        } else {
            this.loadingOverlay.classList.remove('show');
        }
    }

    showInputError(message) {
        this.inputError.textContent = message;
        this.inputError.classList.add('show');
    }

    showOutputInfo(message) {
        this.outputInfo.textContent = message;
        this.outputInfo.classList.add('show');
    }

    clearInputError() {
        this.inputError.classList.remove('show');
    }

    clearMessages() {
        this.inputError.classList.remove('show');
        this.outputInfo.classList.remove('show');
    }

    enableOutputActions() {
        this.copyBtn.disabled = false;
        this.downloadBtn.disabled = false;
    }

    disableOutputActions() {
        this.copyBtn.disabled = true;
        this.downloadBtn.disabled = true;
    }

    showToast(message, type = 'success') {
        this.toast.textContent = message;
        this.toast.className = `toast ${type}`;
        this.toast.classList.add('show');
        
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }

    hideStats() {
        this.statsSection.style.display = 'none';
    }

    showStats(stats) {
        this.statsGrid.innerHTML = '';
        
        Object.entries(stats).forEach(([key, value]) => {
            const statItem = document.createElement('div');
            statItem.className = 'stat-item';
            
            if (typeof value === 'object') {
                statItem.innerHTML = `
                    <div class="stat-value">${value}</div>
                    <div class="stat-label">${key}</div>
                `;
            } else {
                statItem.innerHTML = `
                    <div class="stat-value">${value}</div>
                    <div class="stat-label">${key}</div>
                `;
            }
            
            this.statsGrid.appendChild(statItem);
        });
        
        this.statsSection.style.display = 'block';
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new JsonFormatter();
});
