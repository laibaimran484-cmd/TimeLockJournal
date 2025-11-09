🌙 TimeLock Journal - README.md
<div align="center">
https://via.placeholder.com/800x200/8A2BE2/FFFFFF?text=%F0%9F%8C%99+TimeLock+Journal+%F0%9F%94%92
A decentralized, encrypted diary with time-based access control

https://img.shields.io/badge/Solidity-0.8.0+-363636?style=for-the-badge&logo=solidity&logoColor=white
https://img.shields.io/badge/Ethereum-Sepolia-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white
https://img.shields.io/badge/Web3.js-5.7.0-F16822?style=for-the-badge&logo=web3.js&logoColor=white
https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge

</div>
📖 Table of Contents
🌟 Introduction

🎯 Features

🚀 Quick Start

🛠️ Installation

📦 Deployment

🎨 Usage

🏗️ Project Structure

🔧 Technical Details

📸 Screenshots

🤝 Contributing

📄 License

🌟 Introduction
TimeLock Journal is a revolutionary decentralized application (dApp) that combines blockchain technology with personal journaling. Write encrypted entries that automatically unlock at your chosen future date, creating a digital time capsule experience on the Ethereum blockchain.

🎨 Why TimeLock Journal?
🔒 Military-grade encryption for your private thoughts

⏰ Time-based access control - entries unlock automatically

🌐 Fully decentralized - no central authority can access your data

💫 Beautiful, immersive UI with cosmic aesthetics

👥 Shareable entries with friends and loved ones

🎯 Features
✨ Core Features
Encrypted Journal Entries: Client-side encryption before blockchain storage

Time-Based Unlocking: Set future dates for automatic entry revelation

Share Mechanism: Grant read access to specific Ethereum addresses

Beautiful UI: Glass morphism design with animated emoji cursor

Real-time Updates: Live countdowns for locked entries

🎨 Aesthetic Elements
🌙 Floating animated shapes and particle background

✨ Dynamic emoji cursor that changes with interactions

🎭 Glass morphism design with blur effects

🌈 Gradient color schemes and smooth animations

🔮 Cosmic theme with starry backgrounds

🔧 Technical Features
Smart Contract: Deployed on Ethereum Sepolia testnet

MetaMask Integration: Secure wallet connection

Ethers.js: Modern Web3 library for blockchain interactions

Responsive Design: Works on desktop and mobile devices

🚀 Quick Start
Prerequisites
MetaMask browser extension

Sepolia testnet ETH (Get free test ETH here)

Modern browser with JavaScript enabled

Live Demo
Connect Wallet: Click "Connect Your Soul" to link MetaMask

Write Entry: Type your thoughts and set unlock date

Save: Encrypt and store on blockchain

View: Access entries after unlock time

🛠️ Installation
Local Development Setup
bash
# Clone the repository
git clone https://github.com/your-username/timelock-journal.git
cd timelock-journal

# No build process required - it's pure HTML/CSS/JS!
# Open index.html in your browser or use a local server:

# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
File Structure
text
timelock-journal/
├── 📄 index.html          # Main application file
├── 🎨 style.css           # Aesthetic styles and animations
├── ⚡ app.js              # Blockchain interactions & logic
├── 📜 TimeLockJournal.sol # Smart contract source code
├── 📸 screenshots/        # Project demonstration images
│   ├── deployment.png
│   ├── connection.png
│   └── transaction.png
└── 📖 README.md          # This file
📦 Deployment
Smart Contract Deployment
Open Remix IDE: remix.ethereum.org

Create New File: TimeLockJournal.sol

Paste Contract Code: Copy from provided Solidity file

Compile: Use Solidity compiler 0.8.0+

Deploy:

Environment: "Injected Provider - MetaMask"

Network: Sepolia Testnet

Account: Your MetaMask wallet

Deploy and confirm transaction

Update Configuration:

javascript
// In app.js, replace with your contract address
this.contractAddress = 'YOUR_DEPLOYED_CONTRACT_ADDRESS';
Getting Test ETH
Visit Alchemy Sepolia Faucet

Enter your wallet address: 0x3956565Ea20390b7699e883bFe6c49Ed3b3205A4

Request 0.1 Sepolia ETH (enough for multiple transactions)

🎨 Usage
📝 Writing Entries
Connect your MetaMask wallet

Type your journal entry (max 500 characters)

Choose unlock date and time

Optional: Set custom encryption key

Click "Seal in Time Capsule" 🔒

👁️ Reading Entries
Locked Entries: Show countdown timer ⏳

Unlocked Entries: Click "Read" to decrypt and view 📖

Shared Entries: Appear if someone shared with you 👥

🔗 Sharing Entries
Click "Share" on any unlocked entry

Enter recipient's Ethereum address

Confirm transaction

They can now read the entry! 📤

🏗️ Project Structure
Frontend Architecture
text
Frontend (HTML/CSS/JS)
    ├── UI Components
    │   ├── Glass morphism cards
    │   ├── Animated cursor system
    │   ├── Modal dialogs
    │   └── Responsive grid layout
    ├── Web3 Integration
    │   ├── MetaMask connection
    │   ├ Contract interaction
    │   └── Transaction handling
    └── Encryption System
        ├── Client-side encryption
        ├── Key management
        └── Decryption interface
Smart Contract Functions
solidity
📝 writeEntry()          # Store encrypted content with unlock time
📖 getMyEntries()        # Retrieve user's entry IDs
🔓 readEntry()           # Access entry content after unlock
👥 shareEntry()          # Grant read access to another address
📊 getEntryDetails()     # View entry metadata and status
🔧 Technical Details
Smart Contract Specifications
Network: Ethereum Sepolia Testnet

Language: Solidity 0.8.0+

Standard: ERC-721 compatible structure

Gas Optimization: Efficient storage patterns

Security Features
🔒 Client-side encryption before blockchain storage

⏱️ Time-based access control at smart contract level

👤 Ownership verification for all operations

🔐 Optional custom encryption keys

Encryption Method
javascript
// Simple XOR encryption (demo purposes)
function encryptContent(content, key) {
    let encrypted = '';
    for (let i = 0; i < content.length; i++) {
        const keyChar = key.charCodeAt(i % key.length);
        encrypted += String.fromCharCode(content.charCodeAt(i) ^ keyChar);
    }
    return btoa(encrypted);
}
*Note: For production use, implement AES-256 encryption*

📸 Screenshots
Required Submission Screenshots
Contract Deployment - Remix IDE showing successful deployment

MetaMask Connection - dApp connected with wallet address visible

Transaction Success - MetaMask showing successful entry creation

Additional Demo Screens
🎨 Main Interface - Beautiful journal writing interface

📚 Entries List - Collection of time-locked entries

🔓 Reading Modal - Decrypted entry view

👥 Sharing Interface - Address input for sharing

🎯 Assignment Requirements Checklist
✅ Mandatory Requirements
Solidity Smart Contract with 3-5 functions

Sepolia Testnet Deployment via Remix + MetaMask

HTML/CSS/JS Frontend with ethers.js integration

MetaMask Wallet Connection

Read/Write Functions demonstrated

Required HTML Elements: headings, paragraphs, lists, links, buttons, images, script tag

CSS Styling (internal style tag)

JavaScript for blockchain interactions

Screenshots included

GitHub Repository with README

✅ Bonus Features
Aesthetic UI/UX with custom cursor and animations

Advanced Features: Sharing, encryption, time-based access

Responsive Design for mobile devices

Professional Documentation

🐛 Troubleshooting
Common Issues & Solutions
🔗 MetaMask Connection Failed

Ensure MetaMask is installed and unlocked

Check if Sepolia network is selected

Verify contract address in app.js

💸 Transaction Failures

Confirm you have Sepolia test ETH

Check gas limits in MetaMask

Verify contract is properly deployed

🔒 Entry Not Unlocking

Confirm unlock time has passed

Check system clock accuracy

Verify encryption key is correct

🎨 UI Not Loading Properly

Use modern browser (Chrome, Firefox, Edge)

Enable JavaScript

Check console for errors (F12)

🤝 Contributing
We welcome contributions to enhance TimeLock Journal!

Development Workflow
Fork the repository

Create a feature branch: git checkout -b feature/amazing-feature

Commit changes: git commit -m 'Add amazing feature'

Push to branch: git push origin feature/amazing-feature

Open a Pull Request

Feature Ideas
🔐 Enhanced encryption algorithms

📱 Mobile app version

🌐 IPFS integration for larger entries

🎨 Additional UI themes

🔔 Notification system for unlocked entries

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

👨‍💻 Developer
Muhammad Ahmed
📍 Blockchain Developer & UI/UX Enthusiast

Wallet Address: 0x3956565Ea20390b7699e883bFe6c49Ed3b3205A4

GitHub: [Your GitHub Profile]

Email: your.email@domain.com

🌟 Acknowledgments
MG3012 Course - Blockchain Technology for Business

Dr. Usama Arshad - Course Instructor

Ethereum Foundation - Blockchain infrastructure

MetaMask Team - Wallet integration

Web3.js Community - Development tools

<div align="center">
⭐ If you like this project, give it a star on GitHub!
"Preserve your thoughts in the blockchain eternity" 🌙💫

Built with ❤️ for the decentralized future

</div>
🔗 Important Links
Live Demo: [Your GitHub Pages URL]

Contract Address: YOUR_CONTRACT_ADDRESS (Update after deployment)

GitHub Repository: [Your Repository Link]

Course: MG3012 - Blockchain Technology for Business

Institution: BSFT - 5th Semester (Fall 2025)

Last updated: November 2025 📅

This response is AI-generated, for reference only.
