const express = require('express');
const cors = require('cors');
const { distributeKeyToFleet, fetchAuthLogs } = require('./fleet_manager');
const { analyzeIntrusion } = require('./log_analyzer');

function startApi() {
    const app = express();
    app.use(cors());
    app.use(express.json());

    const PORT = process.env.PORT || 3000;

    app.post('/api/keys/distribute', async (req, res) => {
        try {
            const { servers, publicKey, adminPrivateKey } = req.body;
            // Never log or store the adminPrivateKey
            
            const results = await distributeKeyToFleet(servers, publicKey, adminPrivateKey);
            res.json({ message: "Key distribution complete", results });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/security/audit', async (req, res) => {
        try {
            const { server, adminPrivateKey } = req.body;
            
            const logs = await fetchAuthLogs(server, adminPrivateKey);
            const auditResult = await analyzeIntrusion(logs);
            
            res.json({ status: "Audit complete", audit: auditResult });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.listen(PORT, () => {
        console.log(\`🚀 SecOps API listening on port \${PORT}\`);
    });
}

module.exports = { startApi };
