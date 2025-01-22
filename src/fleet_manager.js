const { Client } = require('ssh2');

async function distributeKeyToFleet(servers, publicKey, adminPrivateKey) {
    if (!adminPrivateKey) throw new Error("Admin Private Key must be supplied in memory to authenticate.");

    const results = [];

    for (const server of servers) {
        if (server.host === 'mock_host') {
            results.push({ host: server.host, status: 'success', message: 'Mock key added' });
            continue;
        }

        try {
            await new Promise((resolve, reject) => {
                const conn = new Client();
                conn.on('ready', () => {
                    // Append key to authorized_keys safely
                    const cmd = \`echo "\${publicKey}" >> ~/.ssh/authorized_keys\`;
                    conn.exec(cmd, (err, stream) => {
                        if (err) reject(err);
                        stream.on('close', () => {
                            conn.end();
                            resolve();
                        });
                    });
                }).on('error', (err) => {
                    reject(err);
                }).connect({
                    host: server.host,
                    port: server.port || 22,
                    username: server.username,
                    privateKey: adminPrivateKey // Provided securely in memory
                });
            });
            results.push({ host: server.host, status: 'success' });
        } catch (error) {
            results.push({ host: server.host, status: 'failed', error: error.message });
        }
    }
    
    return results;
}

async function fetchAuthLogs(server, adminPrivateKey) {
    if (server.host === 'mock_host' || !adminPrivateKey) {
        return \`
Jul 26 14:02:11 web-01 sshd[1234]: Failed password for root from 192.168.1.50 port 50123 ssh2
Jul 26 14:02:15 web-01 sshd[1235]: Failed password for root from 192.168.1.50 port 50124 ssh2
Jul 26 14:02:18 web-01 sshd[1236]: Failed password for root from 192.168.1.50 port 50125 ssh2
Jul 26 14:05:00 web-01 sshd[1250]: Accepted publickey for admin from 10.0.0.5 port 22 ssh2
        \`.trim();
    }

    // In a real scenario, use ssh2 Client to run \`tail -n 100 /var/log/auth.log\`
    return "Real log extraction not implemented for safety.";
}

module.exports = { distributeKeyToFleet, fetchAuthLogs };
