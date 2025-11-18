// Advanced Features Module
// Heatmaps, Route Paths, and Analytics

class AdvancedFeatures {
    constructor(map, tracker) {
        this.map = map;
        this.tracker = tracker;
        this.routePaths = new Map();
        this.heatmapLayer = null;
        this.analyticsData = {
            routeFrequency: {},
            stationActivity: {},
            delays: []
        };
    }
    
    // Draw route paths on the map
    drawRoutePaths() {
        // Sample route paths (in production, use GTFS shapes.txt)
        const sampleRoutes = {
            '1': [
                [40.8582, -73.9318], // Van Cortlandt Park
                [40.8482, -73.9384], // 242 St
                [40.8264, -73.9283], // Dyckman St
                [40.8068, -73.9375], // 125 St
                [40.7808, -73.9812], // 96 St
                [40.7505, -73.9934], // Penn Station
                [40.7128, -73.9060]  // Downtown
            ],
            'L': [
                [40.7394, -73.9901], // Union Square
                [40.7306, -73.9851], // 3 Ave
                [40.7227, -73.9513], // Bedford Ave
                [40.7143, -73.9402], // Lorimer St
                [40.7057, -73.9220]  // Canarsie
            ]
        };
        
        Object.entries(sampleRoutes).forEach(([route, coordinates]) => {
            const color = this.tracker.routeColors[route] || '#808183';
            
            const polyline = L.polyline(coordinates, {
                color: color,
                weight: 4,
                opacity: 0.6,
                smoothFactor: 1
            }).addTo(this.map);
            
            polyline.bindPopup(`${route} Train Route`);
            
            this.routePaths.set(route, polyline);
        });
    }
    
    // Create a heatmap of station activity
    createStationHeatmap(stationActivityData) {
        // This would require leaflet-heat plugin
        // For now, we'll create circle markers with varying sizes
        
        Object.entries(stationActivityData).forEach(([stationId, activity]) => {
            const station = this.tracker.config.stations.find(s => s.id === stationId);
            if (!station) return;
            
            const radius = Math.min(activity / 10, 50); // Scale activity
            const heatColor = this.getHeatColor(activity);
            
            L.circle([station.lat, station.lon], {
                color: heatColor,
                fillColor: heatColor,
                fillOpacity: 0.3,
                radius: radius
            }).addTo(this.map).bindPopup(
                `<b>${station.name}</b><br>Activity: ${activity} departures/hour`
            );
        });
    }
    
    // Get color based on activity level
    getHeatColor(activity) {
        if (activity > 100) return '#EE352E'; // Red - very busy
        if (activity > 50) return '#FF6319';  // Orange - busy
        if (activity > 20) return '#FCCC0A';  // Yellow - moderate
        return '#00933C'; // Green - quiet
    }
    
    // Track and visualize delays
    trackDelays() {
        // Sample delay data
        const delays = [
            { route: '1', station: 'Times Sq-42 St', delay: 5, time: Date.now() },
            { route: 'L', station: 'Bedford Av', delay: 3, time: Date.now() },
            { route: 'Q', station: 'Union Square', delay: 8, time: Date.now() }
        ];
        
        delays.forEach(delay => {
            const station = this.tracker.config.stations.find(s => s.name === delay.station);
            if (!station) return;
            
            // Add a pulsing warning marker for delays
            const warningIcon = L.divIcon({
                className: 'delay-marker',
                html: `<div style="
                    background: #EE352E;
                    color: white;
                    padding: 2px 6px;
                    border-radius: 4px;
                    font-size: 10px;
                    font-weight: bold;
                    animation: pulse 2s infinite;
                ">+${delay.delay}min</div>`,
                iconSize: [50, 20],
                iconAnchor: [25, 10]
            });
            
            L.marker([station.lat, station.lon], { icon: warningIcon })
                .addTo(this.map)
                .bindPopup(`<b>Delay Alert</b><br>${delay.route} Train<br>+${delay.delay} minutes`);
        });
    }
    
    // Analyze and display route statistics
    getRouteStatistics(routeId) {
        // Calculate average speed, frequency, on-time performance
        return {
            route: routeId,
            averageSpeed: Math.random() * 20 + 15, // mph
            frequency: Math.random() * 10 + 5, // trains per hour
            onTimePerformance: Math.random() * 20 + 75, // percentage
            activeTrains: Math.floor(Math.random() * 15) + 5
        };
    }
    
    // Create a dashboard overlay with analytics
    createAnalyticsDashboard() {
        const dashboard = L.control({ position: 'topright' });
        
        dashboard.onAdd = function() {
            const div = L.DomUtil.create('div', 'analytics-dashboard');
            div.style.cssText = `
                background: rgba(0, 0, 0, 0.85);
                padding: 15px;
                border-radius: 8px;
                min-width: 250px;
                color: white;
            `;
            
            div.innerHTML = `
                <h3 style="margin-top: 0; border-bottom: 2px solid #0039A6; padding-bottom: 8px;">
                    📊 System Analytics
                </h3>
                <div style="margin: 10px 0;">
                    <div style="display: flex; justify-content: space-between; margin: 8px 0;">
                        <span>System Status:</span>
                        <span style="color: #00933C; font-weight: bold;">Normal</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin: 8px 0;">
                        <span>Avg. Delay:</span>
                        <span style="color: #FCCC0A; font-weight: bold;">2.3 min</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin: 8px 0;">
                        <span>On-Time:</span>
                        <span style="color: #00933C; font-weight: bold;">87%</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin: 8px 0;">
                        <span>Busiest Line:</span>
                        <span style="color: #EE352E; font-weight: bold;">1 Train</span>
                    </div>
                </div>
            `;
            
            return div;
        };
        
        dashboard.addTo(this.map);
    }
    
    // Create a time-based animation of train movement
    animateTrainMovement(train, fromLatLng, toLatLng, duration = 2000) {
        const steps = 60;
        const latStep = (toLatLng[0] - fromLatLng[0]) / steps;
        const lngStep = (toLatLng[1] - fromLatLng[1]) / steps;
        let currentStep = 0;
        
        const animate = setInterval(() => {
            if (currentStep >= steps) {
                clearInterval(animate);
                return;
            }
            
            const newLat = fromLatLng[0] + (latStep * currentStep);
            const newLng = fromLatLng[1] + (lngStep * currentStep);
            
            // Update train marker position
            const marker = this.tracker.markers.get(`subway_${train.id}`);
            if (marker) {
                marker.setLatLng([newLat, newLng]);
            }
            
            currentStep++;
        }, duration / steps);
    }
    
    // Generate a route comparison chart
    compareRoutes(routes) {
        const comparison = routes.map(route => ({
            route: route,
            stats: this.getRouteStatistics(route)
        }));
        
        console.table(comparison.map(c => ({
            'Route': c.route,
            'Speed (mph)': c.stats.averageSpeed.toFixed(1),
            'Frequency (trains/hr)': c.stats.frequency.toFixed(1),
            'On-Time %': c.stats.onTimePerformance.toFixed(1),
            'Active Trains': c.stats.activeTrains
        })));
        
        return comparison;
    }
    
    // Add a "Find Me" button to center on user location
    addLocationControl() {
        const locationControl = L.control({ position: 'topleft' });
        
        locationControl.onAdd = function(map) {
            const btn = L.DomUtil.create('button', 'location-btn');
            btn.innerHTML = '📍';
            btn.style.cssText = `
                background: white;
                border: 2px solid rgba(0,0,0,0.2);
                border-radius: 4px;
                width: 34px;
                height: 34px;
                font-size: 18px;
                cursor: pointer;
                box-shadow: 0 1px 5px rgba(0,0,0,0.3);
            `;
            
            btn.onclick = function() {
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(function(position) {
                        map.setView([position.coords.latitude, position.coords.longitude], 15);
                        
                        // Add a marker at user location
                        L.marker([position.coords.latitude, position.coords.longitude])
                            .addTo(map)
                            .bindPopup('You are here!')
                            .openPopup();
                    });
                }
            };
            
            return btn;
        };
        
        locationControl.addTo(this.map);
    }
    
    // Clean up all advanced features
    cleanup() {
        // Remove route paths
        this.routePaths.forEach(path => this.map.removeLayer(path));
        this.routePaths.clear();
        
        // Remove heatmap
        if (this.heatmapLayer) {
            this.map.removeLayer(this.heatmapLayer);
        }
    }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AdvancedFeatures;
}

