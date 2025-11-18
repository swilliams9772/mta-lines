# System Architecture

Visual guide to how the NYC MTA Real-Time Transit Tracker works.

## 📐 System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              index.html / demo-advanced.html             │   │
│  │                    (User Interface)                      │   │
│  └────────────┬─────────────────────────────────┬──────────┘   │
│               │                                   │               │
│               ▼                                   ▼               │
│  ┌─────────────────────┐           ┌─────────────────────────┐ │
│  │     styles.css       │           │     Leaflet.js Map      │ │
│  │  (Visual Design)     │           │   (Interactive Map)     │ │
│  └─────────────────────┘           └─────────────────────────┘ │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                        app.js                             │  │
│  │              (Core Application Logic)                     │  │
│  │                                                            │  │
│  │  • Map initialization                                     │  │
│  │  • Vehicle marker management                              │  │
│  │  • Station display                                        │  │
│  │  • Departure board rendering                              │  │
│  │  • Event handling                                         │  │
│  └────────────┬──────────────────────────────────┬──────────┘  │
│               │                                    │              │
│               ▼                                    ▼              │
│  ┌─────────────────────┐           ┌─────────────────────────┐ │
│  │     config.js        │           │  advanced-features.js   │ │
│  │  (Configuration)     │           │  (Extra Visualizations) │ │
│  │                      │           │                         │ │
│  │  • Stations          │           │  • Route paths          │ │
│  │  • Routes            │           │  • Heatmaps             │ │
│  │  • Colors            │           │  • Analytics            │ │
│  │  • Settings          │           │  • Animations           │ │
│  └─────────────────────┘           └─────────────────────────┘ │
│               │                                                   │
│               ▼                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                  gtfs-realtime.js                         │  │
│  │              (Protocol Buffer Parser)                     │  │
│  └────────────┬─────────────────────────────────────────────┘  │
└───────────────┼──────────────────────────────────────────────────┘
                │
                │ HTTP Request (Demo Mode: None / Live Mode: API)
                │
                ▼
┌───────────────────────────────────────────────────────────────────┐
│                      PROXY SERVER (Node.js)                        │
│                           server.js                                │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                      Express.js Server                       │ │
│  │                                                              │ │
│  │  • CORS handling                                            │ │
│  │  • Request caching                                          │ │
│  │  • Error handling                                           │ │
│  │  • Static file serving                                      │ │
│  └─────────────┬───────────────────────────────────────────────┘ │
└─────────────────┼───────────────────────────────────────────────────┘
                  │
                  │ HTTPS Request
                  │
                  ▼
┌───────────────────────────────────────────────────────────────────┐
│                         MTA APIs                                   │
│                                                                     │
│  ┌─────────────────────┐  ┌─────────────────────┐               │
│  │   Subway GTFS-RT    │  │   Bus Time API      │               │
│  │ api-endpoint.mta... │  │ gtfsrt.prod.obany...│               │
│  │                     │  │                     │               │
│  │ • TripUpdates       │  │ • VehiclePositions  │               │
│  │ • VehiclePositions  │  │ • TripUpdates       │               │
│  │ • Alerts            │  │ • Alerts            │               │
│  └─────────────────────┘  └─────────────────────┘               │
│                                                                     │
│  ┌─────────────────────┐  ┌─────────────────────┐               │
│  │   LIRR GTFS-RT      │  │ Metro-North GTFS-RT │               │
│  │ api-endpoint.mta... │  │ api-endpoint.mta... │               │
│  └─────────────────────┘  └─────────────────────┘               │
└───────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow

### Demo Mode Flow
```
User Action → app.js → generateSimulatedData() → Update Map
                ↓
          render UI → Display to User
```

### Live Mode Flow
```
User Action → app.js → fetch(server.js) → MTA APIs
                                              ↓
                                       GTFS-RT Data
                                              ↓
                                    Protocol Buffer
                                              ↓
                                    gtfs-realtime.js
                                              ↓
                                      Parse & Process
                                              ↓
                                      Update Map UI
                                              ↓
                                    Display to User
```

## 🏗️ Component Architecture

### Frontend Components

```
┌─────────────────────────────────────────────────────────────┐
│                      MTATracker Class                        │
│                       (app.js)                               │
│                                                              │
│  Properties:                                                 │
│  • map: Leaflet instance                                    │
│  • markers: Map of vehicle/station markers                  │
│  • vehicleData: Current train/bus positions                 │
│  • config: Configuration object                             │
│  • activeFeeds: Which feeds are enabled                     │
│                                                              │
│  Methods:                                                    │
│  • init()                    - Initialize application       │
│  • initMap()                 - Set up Leaflet map           │
│  • fetchSubwayData()         - Get subway positions         │
│  • fetchBusData()            - Get bus positions            │
│  • updateVehicleMarkers()    - Render vehicles on map       │
│  • addStationMarkers()       - Add station markers          │
│  • showStationDepartures()   - Display departure board      │
│  • updateStats()             - Refresh statistics           │
│  • searchStations()          - Filter stations              │
│  └──────────────────────────────────────────────────────────┘
```

### Advanced Features Component

```
┌─────────────────────────────────────────────────────────────┐
│                 AdvancedFeatures Class                       │
│                  (advanced-features.js)                      │
│                                                              │
│  Methods:                                                    │
│  • drawRoutePaths()          - Draw subway lines            │
│  • createStationHeatmap()    - Activity heatmap             │
│  • trackDelays()             - Show delay markers           │
│  • getRouteStatistics()      - Calculate metrics            │
│  • createAnalyticsDashboard()- Display analytics            │
│  • animateTrainMovement()    - Smooth animations            │
│  • addLocationControl()      - GPS integration              │
│  └──────────────────────────────────────────────────────────┘
```

## 🗂️ File Structure

```
mta-lines/
│
├── 🌐 Frontend (Browser)
│   ├── index.html              # Main application
│   ├── demo-advanced.html      # Advanced features demo
│   ├── styles.css              # All styling
│   ├── app.js                  # Core logic
│   ├── config.js               # Configuration
│   ├── gtfs-realtime.js        # Data parsing
│   └── advanced-features.js    # Extra features
│
├── 🖥️ Backend (Node.js)
│   ├── server.js               # Express API server
│   ├── package.json            # Dependencies
│   └── env-example.txt         # Config template
│
└── 📚 Documentation
    ├── README.md               # Main docs
    ├── QUICKSTART.md           # Quick start
    ├── FEATURES.md             # Feature list
    ├── PROJECT-SUMMARY.md      # Overview
    └── ARCHITECTURE.md         # This file
```

## 🔌 API Endpoints

### Proxy Server Endpoints (server.js)

```
GET /api/subway/vehicles
├─> Fetches: All subway GTFS-RT feeds
├─> Returns: Vehicle positions & trip updates
└─> Cache: 30 seconds

GET /api/bus/vehicles
├─> Fetches: MTA Bus Time API
├─> Returns: Bus positions
├─> Requires: BUS_TIME_API_KEY
└─> Cache: 30 seconds

GET /api/lirr/vehicles
├─> Fetches: LIRR GTFS-RT feed
├─> Returns: LIRR train positions
└─> Cache: 30 seconds

GET /api/mnr/vehicles
├─> Fetches: Metro-North GTFS-RT feed
├─> Returns: Metro-North positions
└─> Cache: 30 seconds

GET /api/health
└─> Returns: Server status

POST /api/cache/clear
└─> Clears: Server cache
```

## 🎨 UI Component Hierarchy

```
Container
│
├── Header
│   ├── Title
│   ├── Controls
│   │   ├── Toggle Subway Button
│   │   ├── Toggle Bus Button
│   │   ├── Toggle LIRR Button
│   │   └── Status Indicator
│   └── ...
│
├── Main Content
│   │
│   ├── Map Container
│   │   ├── Leaflet Map
│   │   │   ├── Tile Layer
│   │   │   ├── Station Markers (blue circles)
│   │   │   └── Vehicle Markers (colored badges)
│   │   │
│   │   └── Legend
│   │       └── Route Colors
│   │
│   └── Sidebar
│       ├── Sidebar Header
│       │   ├── Title
│       │   └── Refresh Button
│       │
│       ├── Station Selector
│       │   ├── Search Input
│       │   └── Popular Stations
│       │
│       └── Departures Container
│           ├── Station Info
│           └── Departure Groups
│               ├── Route Header (badge + name)
│               └── Departure List
│                   └── Departure Items (time + dest)
│
└── Stats Bar
    ├── Active Trains Count
    ├── Active Buses Count
    ├── Last Update Time
    └── Data Source
```

## 🔐 Security Architecture

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
       │ HTTPS (secure)
       │
       ▼
┌─────────────┐
│   Server    │ ← API Keys stored here (not exposed to browser)
└──────┬──────┘
       │
       │ HTTPS + API Key
       │
       ▼
┌─────────────┐
│  MTA APIs   │
└─────────────┘

Security Features:
✅ No API keys in frontend code
✅ CORS protection via proxy
✅ Rate limiting via cache
✅ No user data collection
✅ All connections over HTTPS
```

## 🔄 Update Cycle

```
┌─────────────────────────────────────────────────────────────┐
│                     Application Startup                      │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
                ┌───────────────────────┐
                │   Initialize Map      │
                │   Add Station Markers │
                └───────┬───────────────┘
                        │
                        ▼
                ┌───────────────────────┐
                │   Fetch Initial Data  │
                └───────┬───────────────┘
                        │
                        ▼
        ┌───────────────────────────────────┐
        │   Start Update Interval (30s)     │
        └───────┬───────────────────────────┘
                │
                │ Every 30 seconds:
                │
                ▼
        ┌───────────────────────┐
        │   Fetch New Data      │
        └───────┬───────────────┘
                │
                ▼
        ┌───────────────────────┐
        │   Parse GTFS-RT       │
        └───────┬───────────────┘
                │
                ▼
        ┌───────────────────────┐
        │   Update Markers      │
        │   • Remove old        │
        │   • Add new           │
        │   • Update positions  │
        └───────┬───────────────┘
                │
                ▼
        ┌───────────────────────┐
        │   Update UI           │
        │   • Stats             │
        │   • Timestamp         │
        │   • Status            │
        └───────┬───────────────┘
                │
                └────> Loop back to "Fetch New Data"
```

## 🎯 Event Flow

### User Clicks Station Marker

```
Click Station
     ↓
map.on('click')
     ↓
showStationDepartures(station)
     ↓
generateSimulatedDepartures(station)
     ↓
Group by route
     ↓
Render HTML
     ↓
Update sidebar with:
  • Station name
  • Route badges
  • Departure times
  • Destinations
```

### User Toggles Feed

```
Click Toggle Button
     ↓
toggleFeed(type)
     ↓
activeFeeds[type] = !activeFeeds[type]
     ↓
Update button style
     ↓
refreshData()
     ↓
Fetch appropriate data
     ↓
Update map markers
```

## 🧩 Module Dependencies

```
index.html
  ├─> styles.css
  ├─> Leaflet.js (CDN)
  ├─> Protobuf.js (CDN)
  ├─> config.js
  ├─> gtfs-realtime.js
  └─> app.js
       └─> Uses: CONFIG, transit_realtime

demo-advanced.html
  ├─> All of the above
  └─> advanced-features.js
       └─> Extends: MTATracker

server.js
  ├─> express
  ├─> node-fetch
  ├─> cors
  └─> .env (optional)
```

## 📊 State Management

```
Application State (in MTATracker instance):

{
  map: Leaflet.Map,
  
  markers: Map {
    'subway_train_1': Marker,
    'subway_train_2': Marker,
    'bus_bus_1': Marker,
    'station_127': Marker,
    ...
  },
  
  vehicleData: {
    trains: [
      { id, route, lat, lon, bearing, speed },
      ...
    ],
    buses: [
      { id, route, lat, lon, bearing },
      ...
    ]
  },
  
  activeFeeds: {
    subway: true,
    bus: false,
    lirr: false
  },
  
  config: {
    mode: 'demo',
    stations: [...],
    routes: {...},
    ...
  }
}
```

## 🚀 Deployment Architecture

### Static Hosting (Demo Mode)
```
GitHub Pages / Netlify / Vercel
       │
       └─> index.html + assets
            (No server needed!)
```

### Full Deployment (Live Mode)
```
                    ┌──────────────┐
                    │   Frontend   │
                    │  (S3/CDN)    │
                    └───────┬──────┘
                            │
                            │ API Calls
                            │
                            ▼
                    ┌──────────────┐
                    │ Node Server  │
                    │ (Heroku/AWS) │
                    └───────┬──────┘
                            │
                            │ GTFS-RT
                            │
                            ▼
                    ┌──────────────┐
                    │   MTA APIs   │
                    └──────────────┘
```

## 🔧 Configuration Flow

```
config.js loaded
     ↓
CONFIG object available globally
     ↓
MTATracker constructor reads:
  • CONFIG.mode
  • CONFIG.routes
  • CONFIG.stations
  • CONFIG.map settings
  • CONFIG.features
     ↓
Applied throughout application:
  • Map initialization
  • Station rendering
  • Route colors
  • Update intervals
```

## 📱 Responsive Behavior

```
Desktop (>1024px)
├─> Header: Horizontal
├─> Map: 70% width
└─> Sidebar: 400px fixed

Tablet (768-1024px)
├─> Header: Horizontal
├─> Map: 65% width
└─> Sidebar: 320px fixed

Mobile (<768px)
├─> Header: Vertical stack
├─> Map: Full width, 60vh
└─> Sidebar: Full width, 40vh
```

---

## 💡 Key Design Decisions

### Why No Framework?
- **Learning**: Understand fundamentals
- **Performance**: No framework overhead
- **Simplicity**: Easy to understand
- **Portability**: Works anywhere

### Why Leaflet?
- **Lightweight**: Small bundle size
- **Popular**: Great documentation
- **Flexible**: Easy to customize
- **Free**: No API keys for basic use

### Why Protocol Buffers?
- **Efficient**: Compact binary format
- **Standard**: GTFS-RT uses it
- **Fast**: Quick parsing
- **Structured**: Type-safe data

### Why Node Proxy?
- **CORS**: Avoid browser restrictions
- **Security**: Hide API keys
- **Caching**: Reduce API calls
- **Transformation**: Process data server-side

---

**📐 This architecture enables a fast, scalable, and maintainable real-time transit tracker!**

