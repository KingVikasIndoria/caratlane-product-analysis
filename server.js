const express = require('express');
const path = require('path');
const app = express();
const PORT = 3001;

// Serve static files
app.use(express.static('.'));

// Enable CORS for all routes
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// Serve CSV files with proper headers
app.get('/delhi_ncr_region/*.csv', (req, res, next) => {
    res.header('Content-Type', 'text/csv');
    res.header('Access-Control-Allow-Origin', '*');
    next();
});

// Main route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Caratlane Product Analysis Server is running' });
});

// Listen on all network interfaces (0.0.0.0) instead of just localhost
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`🌐 Network accessible at http://[YOUR_IP_ADDRESS]:${PORT}`);
    console.log(`📊 Open your browser and navigate to: http://localhost:${PORT}`);
    console.log(`💡 To find your IP address, run: ipconfig (Windows) or ifconfig (Mac/Linux)`);
}); 