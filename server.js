// Simple Node.js proxy server for MTA GTFS-RT feeds
// Handles CORS and provides a clean API for the frontend

const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname)));

// MTA Subway GTFS-RT feeds (no API key required as of 2024)
const SUBWAY_FEEDS = {
    '1234567ACES': 'https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-ace',
    'BDFM': 'https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-bdfm',
    'G': 'https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-g',
    'JZ': 'https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-jz',
    'NQRW': 'https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-nqrw',
    'L': 'https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-l',
    'SIR': 'https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-si'
};

// Cache for reducing API calls
const cache = new Map();
const CACHE_DURATION = 30000; // 30 seconds

// Middleware to check cache
const checkCache = (req, res, next) => {
    const key = req.originalUrl;
    const cachedData = cache.get(key);
    
    if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
        console.log('Serving from cache:', key);
        return res.send(cachedData.data);
    }
    
    next();
};

// Endpoint to get all subway vehicle positions
app.get('/api/subway/vehicles', checkCache, async (req, res) => {
    try {
        console.log('Fetching subway vehicle positions...');
        const allVehicles = [];
        
        // Fetch all feeds in parallel
        const feedPromises = Object.entries(SUBWAY_FEEDS).map(async ([lines, url]) => {
            try {
                const response = await fetch(url, {
                    headers: {
                        'x-api-key': process.env.MTA_API_KEY || '' // Optional, not required anymore
                    }
                });
                
                if (!response.ok) {
                    console.error(`Error fetching ${lines}: ${response.status}`);
                    return [];
                }
                
                const buffer = await response.arrayBuffer();
                return { lines, buffer: Buffer.from(buffer) };
            } catch (error) {
                console.error(`Error fetching ${lines}:`, error.message);
                return [];
            }
        });
        
        const results = await Promise.all(feedPromises);
        
        // Return raw protobuf data for client-side parsing
        // In production, you'd parse this server-side
        const data = {
            timestamp: Date.now(),
            feeds: results.filter(r => r.buffer)
        };
        
        cache.set(req.originalUrl, { data, timestamp: Date.now() });
        res.json(data);
    } catch (error) {
        console.error('Error fetching subway data:', error);
        res.status(500).json({ error: 'Failed to fetch subway data' });
    }
});

// Endpoint to get bus vehicle positions
app.get('/api/bus/vehicles', checkCache, async (req, res) => {
    try {
        const apiKey = process.env.BUS_TIME_API_KEY;
        
        if (!apiKey) {
            return res.status(400).json({ 
                error: 'Bus Time API key not configured. Get one at https://bustime.mta.info/wiki/Developers/Index' 
            });
        }
        
        console.log('Fetching bus vehicle positions...');
        const url = `https://gtfsrt.prod.obanyc.com/vehiclePositions?key=${apiKey}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Bus API returned ${response.status}`);
        }
        
        const buffer = await response.arrayBuffer();
        const data = {
            timestamp: Date.now(),
            buffer: Buffer.from(buffer).toString('base64')
        };
        
        cache.set(req.originalUrl, { data, timestamp: Date.now() });
        res.json(data);
    } catch (error) {
        console.error('Error fetching bus data:', error);
        res.status(500).json({ error: 'Failed to fetch bus data' });
    }
});

// Endpoint to get LIRR vehicle positions
app.get('/api/lirr/vehicles', checkCache, async (req, res) => {
    try {
        console.log('Fetching LIRR vehicle positions...');
        const url = 'https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/lirr%2Fgtfs-lirr';
        
        const response = await fetch(url, {
            headers: {
                'x-api-key': process.env.MTA_API_KEY || ''
            }
        });
        
        if (!response.ok) {
            throw new Error(`LIRR API returned ${response.status}`);
        }
        
        const buffer = await response.arrayBuffer();
        const data = {
            timestamp: Date.now(),
            buffer: Buffer.from(buffer).toString('base64')
        };
        
        cache.set(req.originalUrl, { data, timestamp: Date.now() });
        res.json(data);
    } catch (error) {
        console.error('Error fetching LIRR data:', error);
        res.status(500).json({ error: 'Failed to fetch LIRR data' });
    }
});

// Endpoint to get Metro-North vehicle positions
app.get('/api/mnr/vehicles', checkCache, async (req, res) => {
    try {
        console.log('Fetching Metro-North vehicle positions...');
        const url = 'https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/mnr%2Fgtfs-mnr';
        
        const response = await fetch(url, {
            headers: {
                'x-api-key': process.env.MTA_API_KEY || ''
            }
        });
        
        if (!response.ok) {
            throw new Error(`Metro-North API returned ${response.status}`);
        }
        
        const buffer = await response.arrayBuffer();
        const data = {
            timestamp: Date.now(),
            buffer: Buffer.from(buffer).toString('base64')
        };
        
        cache.set(req.originalUrl, { data, timestamp: Date.now() });
        res.json(data);
    } catch (error) {
        console.error('Error fetching Metro-North data:', error);
        res.status(500).json({ error: 'Failed to fetch Metro-North data' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        timestamp: Date.now(),
        cacheSize: cache.size
    });
});

// Clear cache endpoint
app.post('/api/cache/clear', (req, res) => {
    cache.clear();
    res.json({ message: 'Cache cleared', timestamp: Date.now() });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║  🚇 NYC MTA Real-Time Transit Tracker - API Server       ║
╠═══════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:${PORT}               ║
║  View app at: http://localhost:${PORT}                     ║
║                                                           ║
║  API Endpoints:                                           ║
║  - GET /api/subway/vehicles    (Subway trains)            ║
║  - GET /api/bus/vehicles       (MTA buses)                ║
║  - GET /api/lirr/vehicles      (LIRR trains)              ║
║  - GET /api/mnr/vehicles       (Metro-North trains)       ║
║  - GET /api/health             (Health check)             ║
║                                                           ║
║  Environment Variables:                                   ║
║  - MTA_API_KEY (optional, for subway/rail)                ║
║  - BUS_TIME_API_KEY (required for buses)                  ║
╚═══════════════════════════════════════════════════════════╝
    `);
    
    if (!process.env.BUS_TIME_API_KEY) {
        console.log('⚠️  No BUS_TIME_API_KEY found. Bus tracking will not work.');
        console.log('   Get a key at: https://bustime.mta.info/wiki/Developers/Index\n');
    }
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully...');
    cache.clear();
    process.exit(0);
});

