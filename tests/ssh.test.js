const { distributeKeyToFleet } = require('../src/fleet_manager');

describe('Fleet Manager', () => {
    it('should require admin private key', async () => {
        await expect(distributeKeyToFleet([{host: 'test'}], 'ssh-rsa AAAA...', null))
            .rejects.toThrow("Admin Private Key must be supplied in memory to authenticate.");
    });

    it('should process mock servers successfully', async () => {
        const results = await distributeKeyToFleet([{host: 'mock_host'}], 'ssh-rsa ...', 'mock_pk');
        expect(results[0].status).toBe('success');
    });
});
