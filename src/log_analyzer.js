const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function analyzeIntrusion(logs) {
    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        return {
            analysis: "Detected rapid successive failed login attempts targeting the root user from IP 192.168.1.50. This indicates a targeted credential stuffing or brute-force attack.",
            recommended_bans: ["192.168.1.50"]
        };
    }

    const systemPrompt = \`You are an Expert SecOps AI.
    Analyze the provided /var/log/auth.log snippet.
    Identify brute-force attacks, credential stuffing, or suspicious patterns.
    Output JSON ONLY:
    {
      "analysis": "string explanation",
      "recommended_bans": ["ip1", "ip2"]
    }\`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: \`Auth Logs:\\n\${logs}\` }
            ],
            temperature: 0.1,
        });

        const content = response.choices[0].message.content || '{}';
        return JSON.parse(content);
    } catch (error) {
        throw new Error(\`AI Analysis failed: \${error.message}\`);
    }
}

module.exports = { analyzeIntrusion };
