const express = require('express');
const router = express.Router();
const axios = require('axios');

const MASUMI_PAYMENT_URL = process.env.MASUMI_PAYMENT_URL || 'http://localhost:3001/api/v1/payment';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || process.env.ADMIN_KEY;

// GET /api/v1/payment-source/ - Proxy to Masumi payment source
router.get('/', async (req, res) => {
    try {
        console.log('Proxying payment source request to Masumi...');

        const response = await axios.get(`${MASUMI_PAYMENT_URL}/payment-source/`, {
            headers: {
                'token': ADMIN_TOKEN,
                'Content-Type': 'application/json'
            },
            timeout: 5000
        });

        res.json(response.data);

    } catch (error) {
        console.error('Payment source proxy error:', error.message);

        // Fallback response if Masumi is unreachable
        if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
            return res.status(503).json({
                error: 'Masumi payment service unavailable',
                mock: true,
                wallets: {
                    purchasing: process.env.PURCHASING_WALLET || 'addr_test_mock_purchasing',
                    selling: process.env.SELLING_WALLET || 'addr_test_mock_selling'
                }
            });
        }

        res.status(error.response?.status || 500).json({
            error: 'Failed to fetch payment source',
            details: error.message
        });
    }
});

module.exports = router;
