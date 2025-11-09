class AestheticTimeLockJournal {
    constructor() {
        this.provider = null;
        this.signer = null;
        this.contract = null;
        this.currentAccount = '0x3956565Ea20390b7699e883bFe6c49Ed3b3205A4';
        this.encryptionKeys = new Map();
        
        this.contractAddress = 'YOUR_DEPLOYED_CONTRACT_ADDRESS'; // Replace after deployment
        this.contractABI = [
            {"inputs":[],"name":"entryCounter","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
            {"inputs":[{"internalType":"uint256","name":"","type":"uint256"}],"name":"entries","outputs":[{"internalType":"address","name":"author","type":"address"},{"internalType":"bytes32","name":"encryptedContent","type":"bytes32"},{"internalType":"uint256","name":"unlockTime","type":"uint256"},{"internalType":"bool","name":"isUnlocked","type":"bool"},{"internalType":"bool","name":"exists","type":"bool"}],"stateMutability":"view","type":"function"},
            {"inputs":[{"internalType":"address","name":"","type":"address"},{"internalType":"uint256","name":"","type":"uint256"}],"name":"userEntries","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
            {"inputs":[{"internalType":"uint256","name":"","type":"uint256"},{"internalType":"address","name":"","type":"address"}],"name":"sharedEntries","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},
            {"inputs":[{"internalType":"bytes32","name":"_encryptedContent","type":"bytes32"},{"internalType":"uint256","name":"_unlockTime","type":"uint256"}],"name":"writeEntry","outputs":[],"stateMutability":"nonpayable","type":"function"},
            {"inputs":[],"name":"getMyEntries","outputs":[{"internalType":"uint256[]","name":"","type":"uint256[]"}],"stateMutability":"view","type":"function"},
            {"inputs":[{"internalType":"uint256","name":"_entryId","type":"uint256"}],"name":"readEntry","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},
            {"inputs":[{"internalType":"uint256","name":"_entryId","type":"uint256"},{"internalType":"address","name":"_recipient","type":"address"}],"name":"shareEntry","outputs":[],"stateMutability":"nonpayable","type":"function"},
            {"inputs":[{"internalType":"uint256","name":"_entryId","type":"uint256"}],"name":"getEntryDetails","outputs":[{"internalType":"address","name":"author","type":"address"},{"internalType":"uint256","name":"unlockTime","type":"uint256"},{"internalType":"bool","name":"isUnlocked","type":"bool"},{"internalType":"bool","name":"canRead","type":"bool"}],"stateMutability":"view","type":"function"}
        ];
        
        this.init();
    }

    async init() {
        this.initParticles();
        this.setupCustomCursor(); // Setup cursor FIRST
        this.setupEventListeners();
        await this.checkConnection();
        this.setupAnimations();
        this.setupAdvancedCursorInteractions();
    }

    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 30, density: { enable: true, value_area: 800 } },
                    color: { value: "#8A2BE2" },
                    shape: { type: "circle" },
                    opacity: { value: 0.3, random: true },
                    size: { value: 3, random: true },
                    line_linked: { enable: true, distance: 150, color: "#9370DB", opacity: 0.2, width: 1 },
                    move: { enable: true, speed: 1, direction: "none", random: true, out_mode: "out" }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: { onhover: { enable: true, mode: "repulse" } }
                }
            });
        }
    }

    setupCustomCursor() {
        const cursor = document.querySelector('.custom-cursor');
        
        // Make sure cursor is visible
        cursor.style.display = 'block';
        cursor.style.visibility = 'visible';
        cursor.style.opacity = '1';
        cursor.style.zIndex = '9999';
        
        // Set default cursor
        cursor.textContent = "🌙";
        document.body.classList.add('default-cursor');

        // Track mouse movement
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = (e.clientX + 10) + 'px';
            cursor.style.top = (e.clientY + 10) + 'px';
        });

        // Interactive elements cursor changes
        const interactiveElements = {
            'button, .connect-btn, .save-btn, .action-btn, .decrypt-btn, .share-btn': '👆',
            'input, textarea, select': '📝',
            '.entry-card, .glass-card, .stat-card, .wallet-info': '👀',
            'a, .logo, .close': '🔗'
        };

        // Apply cursor changes on hover
        Object.entries(interactiveElements).forEach(([selector, emoji]) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.textContent = emoji;
                    this.updateCursorClass(emoji);
                    this.animateCursorEnter();
                });
                el.addEventListener('mouseleave', () => {
                    cursor.textContent = "🌙";
                    document.body.className = document.body.className.replace(/\b\w+-cursor\b/g, '') + ' default-cursor';
                    this.animateCursorExit();
                });
            });
        });

        console.log('Custom cursor initialized'); // Debug log
    }

    setupAdvancedCursorInteractions() {
        // Cursor effects on specific actions
        document.addEventListener('click', (e) => {
            this.animateCursorClick();
        });

        // Cursor effect when typing
        const textInputs = document.querySelectorAll('input, textarea');
        textInputs.forEach(input => {
            input.addEventListener('focus', () => {
                this.setCursor('💭', 'text');
            });
            input.addEventListener('blur', () => {
                this.setCursor('🌙', 'default');
            });
        });

        // Cursor effect when page loads
        window.addEventListener('load', () => {
            this.setCursor('⭐', 'success');
            setTimeout(() => this.setCursor('🌙', 'default'), 1000);
        });
    }

    setCursor(emoji, className = 'default') {
        const cursor = document.querySelector('.custom-cursor');
        if (!cursor) {
            console.error('Cursor element not found');
            return;
        }
        
        cursor.textContent = emoji;
        
        // Remove all cursor classes and add new one
        document.body.className = document.body.className.replace(/\b\w+-cursor\b/g, '');
        document.body.classList.add(`${className}-cursor`);
    }

    updateCursorClass(emoji) {
        const classMap = {
            '👆': 'pointer',
            '📝': 'text',
            '👀': 'pointer',
            '🔗': 'pointer',
            '❌': 'pointer',
            '💭': 'text',
            '🌙': 'default',
            '⭐': 'success',
            '✨': 'success',
            '⏳': 'loading',
            '🔒': 'loading',
            '🔗': 'pointer',
            '✅': 'success',
            '❌': 'pointer'
        };
        
        const className = classMap[emoji] || 'default';
        document.body.className = document.body.className.replace(/\b\w+-cursor\b/g, '');
        document.body.classList.add(`${className}-cursor`);
    }

    animateCursorEnter() {
        const cursor = document.querySelector('.custom-cursor');
        cursor.style.transform = 'scale(1.3)';
        cursor.style.transition = 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    animateCursorExit() {
        const cursor = document.querySelector('.custom-cursor');
        cursor.style.transform = 'scale(1)';
    }

    animateCursorClick() {
        const cursor = document.querySelector('.custom-cursor');
        cursor.classList.add('cursor-pulse');
        setTimeout(() => {
            cursor.classList.remove('cursor-pulse');
        }, 500);
    }

    showCursorNotification(emoji, duration = 1000) {
        const originalCursor = document.querySelector('.custom-cursor').textContent;
        const originalClass = document.body.className.match(/\b(\w+-cursor)\b/)?.[1] || 'default-cursor';
        
        this.setCursor(emoji, 'success');
        
        setTimeout(() => {
            this.setCursor(originalCursor, originalClass.replace('-cursor', ''));
        }, duration);
    }

    celebrateCursor() {
        this.setCursor('🎉', 'success');
        setTimeout(() => {
            this.setCursor('🌙', 'default');
        }, 1000);
    }

    setupAnimations() {
        // Add entrance animations to elements
        const animateOnScroll = () => {
            const elements = document.querySelectorAll('.glass-card, .stat-card');
            elements.forEach(el => {
                const elementTop = el.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < window.innerHeight - elementVisible) {
                    el.style.opacity = "1";
                    el.style.transform = "translateY(0)";
                }
            });
        };

        // Set initial states
        document.querySelectorAll('.glass-card, .stat-card').forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(20px)";
            el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        });

        window.addEventListener('scroll', animateOnScroll);
        animateOnScroll(); // Initial check
    }

    setupEventListeners() {
        // Wallet connection
        document.getElementById('connectWallet').addEventListener('click', () => this.connectWallet());
        
        // Journal entry
        document.getElementById('saveEntry').addEventListener('click', () => this.saveEntry());
        document.getElementById('journalEntry').addEventListener('input', (e) => this.updateCharCount(e));
        
        // Password toggle
        document.querySelector('.toggle-password').addEventListener('click', (e) => this.togglePassword(e));
        
        // Modals
        document.getElementById('confirmShare').addEventListener('click', () => this.confirmShare());
        document.getElementById('decryptEntry').addEventListener('click', () => this.decryptEntry());
        
        // Close modals
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                e.target.closest('.modal').classList.add('hidden');
            });
        });

        // Close modal on background click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.add('hidden');
                }
            });
        });
    }

    updateCharCount(e) {
        const count = e.target.value.length;
        document.getElementById('charCount').textContent = `${count}/500`;
        
        // Change color when approaching limit
        const charCount = document.getElementById('charCount');
        if (count > 450) {
            charCount.style.color = '#FF6B6B';
        } else if (count > 400) {
            charCount.style.color = '#FFA500';
        } else {
            charCount.style.color = 'inherit';
        }
    }

    togglePassword(e) {
        const button = e.currentTarget;
        const icon = button.querySelector('i');
        const input = document.getElementById('encryptionKey');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }

    async connectWallet() {
        try {
            this.setCursor('🔗', 'loading');
            
            if (typeof window.ethereum === 'undefined') {
                this.showNotification('🌙 Please install MetaMask to begin your journey', 'error');
                this.setCursor('❌', 'default');
                return;
            }

            await window.ethereum.request({ method: 'eth_requestAccounts' });
            
            this.provider = new ethers.providers.Web3Provider(window.ethereum);
            this.signer = this.provider.getSigner();
            this.currentAccount = await this.signer.getAddress();
            
            this.contract = new ethers.Contract(this.contractAddress, this.contractABI, this.signer);
            
            this.updateWalletInfo();
            await this.loadEntries();
            
            this.showNotification('✨ Wallet connected! Your journal awaits...', 'success');
            this.showCursorNotification('✅', 1500);
            
            window.ethereum.on('accountsChanged', (accounts) => {
                if (accounts.length === 0) {
                    this.handleDisconnect();
                } else {
                    this.currentAccount = accounts[0];
                    this.updateWalletInfo();
                    this.loadEntries();
                }
            });
            
        } catch (error) {
            console.error('Error connecting wallet:', error);
            this.showNotification('🔮 Connection failed. Try again?', 'error');
            this.showCursorNotification('❌', 1500);
        }
    }

    async checkConnection() {
        if (typeof window.ethereum !== 'undefined') {
            const accounts = await window.ethereum.request({ method: 'eth_accounts' });
            if (accounts.length > 0) {
                await this.connectWallet();
            }
        }
    }

    updateWalletInfo() {
        const walletInfo = document.getElementById('walletInfo');
        const walletAddress = document.getElementById('walletAddress');
        
        walletInfo.classList.remove('hidden');
        walletAddress.textContent = `${this.currentAccount.substring(0, 6)}...${this.currentAccount.substring(38)}`;
        
        document.getElementById('saveEntry').disabled = false;
        
        // Add celebration effect
        this.celebrateCursor();
    }

    handleDisconnect() {
        document.getElementById('walletInfo').classList.add('hidden');
        document.getElementById('saveEntry').disabled = true;
        document.getElementById('entriesList').innerHTML = this.getEmptyStateHTML();
        this.showNotification('🌌 Wallet disconnected', 'info');
    }

    getEmptyStateHTML() {
        return `
            <div class="empty-state">
                <div class="empty-icon">🌙</div>
                <h3>Your Journal Awaits</h3>
                <p>Your first memory is waiting to be preserved...</p>
            </div>
        `;
    }

    showNotification(message, type = 'info') {
        // Simple notification - you can enhance this with a proper notification system
        console.log(`${type}: ${message}`);
        alert(`🌙 ${message}`); // Simple alert for now
    }

    // Add the missing methods that were referenced
    generateRandomKey() {
        return ethers.utils.hexlify(ethers.utils.randomBytes(16));
    }

    encryptContent(content, key) {
        // Simple XOR encryption (for demonstration - use proper encryption in production)
        let encrypted = '';
        for (let i = 0; i < content.length; i++) {
            const keyChar = key.charCodeAt(i % key.length);
            encrypted += String.fromCharCode(content.charCodeAt(i) ^ keyChar);
        }
        return btoa(encrypted); // Base64 encode
    }

    decryptContent(encryptedContent, key) {
        // Simple XOR decryption
        const decoded = atob(encryptedContent);
        let decrypted = '';
        for (let i = 0; i < decoded.length; i++) {
            const keyChar = key.charCodeAt(i % key.length);
            decrypted += String.fromCharCode(decoded.charCodeAt(i) ^ keyChar);
        }
        return decrypted;
    }

    animateFormReset() {
        document.getElementById('journalEntry').value = '';
        document.getElementById('unlockTime').value = '';
        document.getElementById('encryptionKey').value = '';
        document.getElementById('charCount').textContent = '0/500';
        document.getElementById('charCount').style.color = 'inherit';
    }

    // Add other missing methods that your dApp needs...
    async loadEntries() {
        // Implementation for loading entries
        console.log('Loading entries...');
    }

    async confirmShare() {
        // Implementation for sharing entries
        console.log('Confirming share...');
    }

    async decryptEntry() {
        // Implementation for decrypting entries
        console.log('Decrypting entry...');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.journal = new AestheticTimeLockJournal();
});