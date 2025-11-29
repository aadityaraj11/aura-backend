const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Routes
const userRoutes = require('./routes/user');
const userAgentRoutes = require('./routes/userAgent');
const marketerRoutes = require('./routes/marketer');
const dashboardRoutes = require('./routes/dashboard');

// New API v1 routes
const offersRoutes = require('./routes/offers');
const paymentRoutes = require('./routes/payment');
const webhookRoutes = require('./routes/webhook');
const mockRoutes = require('./routes/mock');

// API v1 route structure
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/user-agent', userAgentRoutes);
app.use('/api/v1/marketer', marketerRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/offers', offersRoutes);
app.use('/api/v1/payment-source', paymentRoutes);
app.use('/api/v1/webhook', webhookRoutes);
app.use('/api/v1/_mock', mockRoutes);

const PORT = process.env.PORT || 4000;

const { sequelize } = require('./models');

// Sync Database and Start Server
sequelize.sync({ alter: true }).then(() => {
    console.log('✅ Database synced successfully');
    app.listen(PORT, () => {
        console.log(`Aura Backend running on port ${PORT}`);
        console.log(`Masumi Registry: ${process.env.MASUMI_REGISTRY_URL}`);
        console.log(`Masumi Payment: ${process.env.MASUMI_PAYMENT_URL}`);
    });
}).catch(err => {
    console.error('❌ Database sync failed:', err);
});
