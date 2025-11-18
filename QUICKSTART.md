# Quick Start Guide

Get up and running with the NYC MTA Real-Time Transit Tracker in minutes!

## Option 1: Demo Mode (No Setup Required) ⚡

The easiest way to try the tracker - works immediately in your browser!

1. **Open the file:**
   ```bash
   open index.html
   ```
   Or simply double-click `index.html` in Finder

2. **That's it!** The app will run in demo mode with simulated train/bus data

## Option 2: Live Mode (With Real MTA Data) 🚀

To connect to real MTA APIs, you'll need to run the Node.js proxy server.

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: (Optional) Set Up API Keys

For subway and LIRR data, **no API key is required** (as of 2024)!

For bus tracking, you'll need a free API key:

1. Go to [MTA Bus Time Developer Portal](https://bustime.mta.info/wiki/Developers/Index)
2. Sign up for a free account
3. Get your API key
4. Create a `.env` file:
   ```bash
   cp env-example.txt .env
   ```
5. Add your key to `.env`:
   ```
   BUS_TIME_API_KEY=your_actual_key_here
   ```

### Step 3: Start the Server

```bash
npm start
```

You should see:
```
╔═══════════════════════════════════════════════════════════╗
║  🚇 NYC MTA Real-Time Transit Tracker - API Server       ║
╠═══════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:3000                 ║
║  ...                                                      ║
╚═══════════════════════════════════════════════════════════╝
```

### Step 4: Enable Live Mode

Open `config.js` and change:
```javascript
mode: 'demo',  // Change this to 'live'
```
to:
```javascript
mode: 'live',
```

### Step 5: Open the App

Visit [http://localhost:3000](http://localhost:3000) in your browser

## Features to Try

### 🗺️ Interactive Map
- **Zoom and Pan**: Explore NYC transit system
- **Click Stations**: See real-time departures
- **Hover Stations**: View station names

### 🚇 Toggle Transit Types
- Click **🚇 Subway** to show/hide subway trains
- Click **🚌 Bus** to show/hide buses (requires API key in live mode)
- Click **🚆 LIRR** to show/hide Long Island Rail Road

### 📍 Station Search
- Use the search box to find specific stations
- Click "Popular Stations" chips for quick access
- View multiple routes at each station

### 📊 Live Statistics
- See active vehicle counts
- Monitor last update time
- Check connection status

## Keyboard Shortcuts

While in the app:
- **R** - Refresh data manually
- **+/-** - Zoom in/out on map
- **ESC** - Clear station selection

## Troubleshooting

### "Can't connect to API" in Live Mode

**Solution 1:** Make sure the server is running
```bash
npm start
```

**Solution 2:** Check that config.js has the correct URL:
```javascript
apiBaseUrl: 'http://localhost:3000/api',
```

### Buses not showing in Live Mode

You need a Bus Time API key. See Step 2 above.

### Map not loading

Check your internet connection - map tiles are loaded from external CDN.

### Performance issues with many vehicles

Adjust the update interval in `config.js`:
```javascript
updateInterval: 60000, // Update every 60 seconds instead of 30
```

## Customization Tips

### Change Map Theme

Edit `app.js` around line 51:
```javascript
// Light theme
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', ...)

// Satellite (requires Mapbox account)
L.tileLayer('https://api.mapbox.com/styles/v1/mapbox/satellite-v9/tiles/{z}/{x}/{y}', ...)
```

### Add Your Favorite Stations

Edit `config.js` - add to the `stations` array:
```javascript
{ 
    name: 'Your Station', 
    id: 'STATION_ID', 
    lat: 40.xxxx, 
    lon: -73.xxxx, 
    routes: ['A', 'C'] 
}
```

Find station IDs and coordinates in [MTA's GTFS Static Data](https://new.mta.info/developers).

### Adjust Colors

Edit `config.js` to customize route colors:
```javascript
routes: {
    '1': { name: '1 Train', color: '#YOUR_COLOR', type: 'subway' },
    // ...
}
```

## What's Next?

- **Add Service Alerts**: Extend to show delays and service changes
- **Route Planning**: Integrate trip planning features
- **Historical Data**: Track on-time performance over time
- **Mobile App**: Convert to React Native or Progressive Web App

## Support

- Check [README.md](README.md) for detailed documentation
- Review [MTA Developer Resources](https://new.mta.info/developers)
- Explore [GTFS Realtime specification](https://developers.google.com/transit/gtfs-realtime)

---

**Enjoy tracking NYC transit! 🚇🚌🚆**

