# Smart SSH Key Manager

A SecOps / Zero Trust portal to centrally manage employee SSH access across a fleet of Linux servers. Automatically pushes public keys to `authorized_keys`, aggregates `/var/log/auth.log` data, and uses AI Intrusion Detection to identify credential stuffing patterns for automated firewall bans.

## Features
- **Fleet Manager:** Utilizes the `ssh2` Node.js package to connect securely to remote servers.
- **Log Aggregation:** Pulls authentication logs directly from target nodes.
- **AI Intrusion Detection:** The LLM analyzes the logs to differentiate between routine internet background noise and targeted human/bot brute force attacks.
- **Secure Memory:** Master keys are held only in memory during the execution phase.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set Environment Variables:
   ```
   OPENAI_API_KEY=your_key
   ```
3. Run the portal:
   ```bash
   npm start
   ```

*(Note: For safety during demo/testing, the fleet connection methods simulate the connection unless valid SSH credentials are provided).*

**Author:** Muhammad Rauf
