const axios = require('axios');

const REGISTRY_URL = process.env.MASUMI_REGISTRY_URL || 'http://localhost:3000/api/v1';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'F93A7D1C5E82B4F9D2A6C4E1F87B9A33';

const registerAgent = async (agentData) => {
    try {
        // Construct payload for Masumi Registry
        // Based on user's curl example:
        // {
        //   "crewAgentName": "CrewAI",
        //   "walletVkey": "...",
        //   "network": "Preprod"
        // }
        // Note: The user's prompt implies we should register the user as an agent.
        // We'll map User data to Registry requirements.

        const payload = {
            crewAgentName: agentData.name || 'Aura User Agent',
            walletVkey: agentData.walletVkey || '91d4bbde3b455626f0292092e8e02544ce37f752484e3299bc563fd8', // Default/Mock for hackathon if not provided
            network: 'Preprod',
            // Optional fields if supported by the specific registry version/endpoint
            description: `Aura User Agent for ${agentData.name}`,
            tags: ['aura', 'user-agent', ...agentData.interests],
            apiBaseUrl: agentData.apiBaseUrl || 'http://localhost:3005/user-agent/evaluate-offer' // Pointing back to us
        };

        console.log('Registering Agent on Masumi:', payload);

        const response = await axios.post(`${REGISTRY_URL}/registry-entry/`, payload, {
            headers: {
                'token': ADMIN_TOKEN,
                'Content-Type': 'application/json'
            }
        });

        return response.data;
    } catch (error) {
        console.error('Masumi Registry Error:', error.response ? error.response.data : error.message);
        // Return null or throw depending on strictness. For hackathon, we might want to proceed even if registry fails (mocking it).
        // But requirement says "Also create a Masumi Registry Entry".
        // We'll throw to be loud about failures, but catch in controller.
        throw error;
    }
};

module.exports = {
    registerAgent
};
