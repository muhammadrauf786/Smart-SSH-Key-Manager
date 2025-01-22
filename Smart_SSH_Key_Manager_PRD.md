# Product Requirements Document (PRD)

**Project Title:** Smart SSH Key Manager
**Category:** Full Stack Cloud & DevOps
**Target Audience:** SysAdmins, Security Teams.

## 1. Executive Summary & Objective
Managing `authorized_keys` across 50 servers is a nightmare. The "Smart SSH Key Manager" is a centralized Node.js portal. Employees upload their public keys. An automated script SSHs into the fleet to update the authorized keys. The AI component analyzes Linux `auth.log` files pulled from the servers to detect brute-force patterns and automatically suggests IP bans to the firewall.

## 2. Core Features & Capabilities
- **Key Distribution:** Node.js backend uses `ssh2` to connect to fleet servers and append/remove public keys dynamically.
- **Log Aggregation:** Pulls `/var/log/auth.log` from the servers to monitor login attempts.
- **AI Intrusion Detection:** The LLM reads the log snippets, categorizing failed logins as routine bot noise or targeted credential stuffing attacks, updating the UI.

## 3. Technical Specifications & Architecture
- **Language/Framework:** Node.js (JavaScript).
- **Paradigm:** SecOps / Fleet Management.
- **Dependencies:** `ssh2`, `express`, `openai`.

### 3.1 Required Directory Structure
```text
Smart_SSH_Key_Manager/
├── Smart_SSH_Key_Manager_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── fleet_manager.js
│   ├── log_analyzer.js
│   └── api.js
└── tests/
    └── ssh.test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "SecOps / Zero Trust" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Smart SSH Key Manager portal`.
  - **Commit 2:** Message: `Integrate ssh2 package for fleet key distribution`.
  - **Commit 3:** Message: `Add auth.log aggregation and AI intrusion detection engine`.

## 5. Security & Edge Cases
- **Root Key Compromise:** To manage keys on 50 servers, this central portal needs an extremely privileged Master Key. The portal MUST NOT store the private key on disk. It must require the Admin to input an encrypted password to unlock the private key in memory during deployment operations only.
