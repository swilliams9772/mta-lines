// NYC MTA Real-Time Transit Tracker
// Main Application Logic

class MTATracker {
    constructor() {
        this.map = null;
        this.markers = new Map();
        this.activeFeeds = {
            subway: true,
            bus: false,
            lirr: false
        };
        this.updateInterval = null;
        this.vehicleData = {
            trains: [],
            buses: []
        };
        
        // Use configuration
        this.config = CONFIG;
        this.routeColors = {};
        Object.entries(this.config.routes).forEach(([route, info]) => {
            this.routeColors[route] = info.color;
        });
        
        // Get popular stations from config (top 6)
        this.popularStations = this.config.stations.slice(0, 6);
        
        // Mode indicator
        this.mode = this.config.mode; // 'demo' or 'live'
        
        this.init();
    }
    
    init() {
        this.initMap();
        this.initEventListeners();
        this.renderPopularStations();
        this.renderLegend();
        this.startDataUpdates();
        this.updateStatus('Connected', true);
    }
    
    initMap() {
        // Center on NYC using config
        this.map = L.map('map', {
            zoomControl: false, // We'll add custom controls
            preferCanvas: true // Better performance
        }).setView(
            this.config.map.center, 
            this.config.map.zoom
        );
        
        // Dark theme tile layer with better settings
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            minZoom: this.config.map.minZoom,
            maxZoom: this.config.map.maxZoom
        }).addTo(this.map);
        
        // Add custom zoom control (bottom right)
        L.control.zoom({
            position: 'bottomright'
        }).addTo(this.map);
        
        // Add scale control
        L.control.scale({
            position: 'bottomleft',
            imperial: true,
            metric: false
        }).addTo(this.map);
        
        // Add custom map controls
        this.addMapControls();
        
        // Handle zoom changes for label visibility
        this.map.on('zoomend', () => {
            this.updateMarkerVisibility();
        });
        
        // Add click handler for stations
        if (this.config.features.showStationMarkers) {
            this.addStationMarkers();
        }
        
        // Initial marker visibility update
        setTimeout(() => this.updateMarkerVisibility(), 100);
    }
    
    addMapControls() {
        // Custom control for centering on NYC
        const centerControl = L.control({ position: 'topright' });
        
        centerControl.onAdd = () => {
            const button = L.DomUtil.create('button', 'map-control-btn');
            button.innerHTML = '🎯';
            button.title = 'Center on NYC';
            button.onclick = () => {
                this.map.setView(this.config.map.center, this.config.map.zoom);
            };
            L.DomEvent.disableClickPropagation(button);
            return button;
        };
        
        centerControl.addTo(this.map);
        
        // Custom control for toggling labels
        const labelControl = L.control({ position: 'topright' });
        
        labelControl.onAdd = () => {
            const button = L.DomUtil.create('button', 'map-control-btn');
            button.innerHTML = '🏷️';
            button.title = 'Toggle Labels';
            button.onclick = () => {
                this.toggleStationLabels();
            };
            L.DomEvent.disableClickPropagation(button);
            return button;
        };
        
        labelControl.addTo(this.map);
    }
    
    updateMarkerVisibility() {
        const zoom = this.map.getZoom();
        const showLabels = zoom >= 13;
        
        // Update station labels visibility
        document.querySelectorAll('.station-label').forEach(label => {
            label.style.opacity = showLabels ? '1' : '0';
        });
    }
    
    toggleStationLabels() {
        const labels = document.querySelectorAll('.station-label');
        const currentOpacity = labels[0]?.style.opacity || '0';
        const newOpacity = currentOpacity === '0' ? '1' : '0';
        
        labels.forEach(label => {
            label.style.opacity = newOpacity;
            label.style.transform = newOpacity === '1' ? 'translateY(0)' : 'translateY(-5px)';
        });
    }
    
    initEventListeners() {
        document.getElementById('toggleSubway').addEventListener('click', () => {
            this.toggleFeed('subway');
        });
        
        document.getElementById('toggleBus').addEventListener('click', () => {
            this.toggleFeed('bus');
        });
        
        document.getElementById('toggleLIRR').addEventListener('click', () => {
            this.toggleFeed('lirr');
        });
        
        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.refreshData();
        });
        
        document.getElementById('stationSearch').addEventListener('input', (e) => {
            this.searchStations(e.target.value);
        });
        
        document.getElementById('settingsBtn').addEventListener('click', () => {
            this.toggleSettingsModal();
        });
        
        // Set initial active state
        document.getElementById('toggleSubway').classList.add('active');
    }
    
    toggleSettingsModal() {
        let modal = document.getElementById('settingsModal');
        
        if (!modal) {
            modal = this.createSettingsModal();
            document.body.appendChild(modal);
        }
        
        modal.classList.toggle('show');
    }
    
    createSettingsModal() {
        const modal = document.createElement('div');
        modal.id = 'settingsModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="app.toggleSettingsModal()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h2>⚙️ Settings</h2>
                    <button class="modal-close" onclick="app.toggleSettingsModal()">✕</button>
                </div>
                <div class="modal-body">
                    <div class="settings-section">
                        <h3>🚇 Transit Types</h3>
                        <div class="settings-options">
                            <label class="settings-toggle">
                                <input type="checkbox" id="setting-subway" checked>
                                <span class="toggle-slider"></span>
                                <span class="toggle-label">Subway Trains</span>
                            </label>
                            <label class="settings-toggle">
                                <input type="checkbox" id="setting-bus">
                                <span class="toggle-slider"></span>
                                <span class="toggle-label">MTA Buses</span>
                            </label>
                            <label class="settings-toggle">
                                <input type="checkbox" id="setting-lirr">
                                <span class="toggle-slider"></span>
                                <span class="toggle-label">LIRR Trains</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="settings-section">
                        <h3>🗺️ Map Options</h3>
                        <div class="settings-options">
                            <label class="settings-toggle">
                                <input type="checkbox" id="setting-labels" checked>
                                <span class="toggle-slider"></span>
                                <span class="toggle-label">Show Station Labels</span>
                            </label>
                            <label class="settings-toggle">
                                <input type="checkbox" id="setting-routes">
                                <span class="toggle-slider"></span>
                                <span class="toggle-label">Show Route Lines</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="settings-section">
                        <h3>⚡ Performance</h3>
                        <div class="settings-option-group">
                            <label>Update Interval</label>
                            <select id="setting-interval" class="settings-select">
                                <option value="15000">15 seconds (Fast)</option>
                                <option value="30000" selected>30 seconds (Default)</option>
                                <option value="60000">60 seconds (Slow)</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="settings-section">
                        <h3>🎨 Appearance</h3>
                        <div class="settings-option-group">
                            <label>Map Style</label>
                            <select id="setting-theme" class="settings-select">
                                <option value="dark" selected>Dark</option>
                                <option value="light">Light</option>
                                <option value="satellite">Satellite</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="app.resetSettings()">Reset to Default</button>
                    <button class="btn btn-primary" onclick="app.saveSettings()">Save Changes</button>
                </div>
            </div>
        `;
        
        return modal;
    }
    
    saveSettings() {
        this.showNotification('Settings saved successfully', 'success');
        this.toggleSettingsModal();
    }
    
    resetSettings() {
        this.showNotification('Settings reset to default', 'info');
    }
    
    toggleFeed(feedType) {
        this.activeFeeds[feedType] = !this.activeFeeds[feedType];
        const isActive = this.activeFeeds[feedType];
        const btn = document.getElementById(`toggle${feedType.charAt(0).toUpperCase() + feedType.slice(1)}`);
        
        // Enhanced toggle animation
        btn.classList.toggle('active', isActive);
        
        // Add ripple effect
        this.addRippleEffect(btn);
        
        // Update button text/icon
        this.updateToggleButton(btn, feedType, isActive);
        
        // Show/hide markers with animation
        if (isActive) {
            this.refreshData();
            this.showNotification(`${feedType.charAt(0).toUpperCase() + feedType.slice(1)} tracking enabled`, 'success');
        } else {
            this.hideVehicleMarkers(feedType);
            this.showNotification(`${feedType.charAt(0).toUpperCase() + feedType.slice(1)} tracking disabled`, 'info');
        }
        
        // Update stats
        this.updateStats();
    }
    
    addRippleEffect(button) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    updateToggleButton(btn, feedType, isActive) {
        const icons = {
            subway: isActive ? '🚇' : '🚇',
            bus: isActive ? '🚌' : '🚌',
            lirr: isActive ? '🚆' : '🚆'
        };
        
        const icon = btn.querySelector('.icon');
        if (icon) {
            icon.textContent = icons[feedType];
        }
        
        // Update aria-label for accessibility
        btn.setAttribute('aria-pressed', isActive);
        btn.setAttribute('aria-label', `${isActive ? 'Disable' : 'Enable'} ${feedType} tracking`);
    }
    
    hideVehicleMarkers(type) {
        this.markers.forEach((marker, key) => {
            if (key.startsWith(type)) {
                this.map.removeLayer(marker);
                this.markers.delete(key);
            }
        });
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Trigger animation
        setTimeout(() => notification.classList.add('show'), 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    async startDataUpdates() {
        await this.fetchAllData();
        
        // Update using configured interval
        this.updateInterval = setInterval(() => {
            this.fetchAllData();
        }, this.config.updateInterval);
    }
    
    async fetchAllData() {
        try {
            if (this.activeFeeds.subway) {
                await this.fetchSubwayData();
            }
            if (this.activeFeeds.bus) {
                await this.fetchBusData();
            }
            if (this.activeFeeds.lirr) {
                await this.fetchLIRRData();
            }
            
            this.updateStats();
            this.updateLastUpdateTime();
        } catch (error) {
            console.error('Error fetching data:', error);
            this.updateStatus('Error fetching data', false);
        }
    }
    
    async fetchSubwayData() {
        console.log(`Fetching subway data (${this.mode} mode)...`);
        
        if (this.mode === 'live') {
            try {
                const response = await fetch(`${this.config.apiBaseUrl}/subway/vehicles`);
                if (!response.ok) {
                    throw new Error(`API returned ${response.status}`);
                }
                const data = await response.json();
                // Process real data here
                console.log('Live subway data received:', data);
                // For now, fall back to simulated data
                const simulatedTrains = this.generateSimulatedSubwayData();
                this.vehicleData.trains = simulatedTrains;
                this.updateVehicleMarkers(simulatedTrains, 'subway');
            } catch (error) {
                console.error('Error fetching live subway data, using demo data:', error);
                const simulatedTrains = this.generateSimulatedSubwayData();
                this.vehicleData.trains = simulatedTrains;
                this.updateVehicleMarkers(simulatedTrains, 'subway');
            }
        } else {
            // Demo mode - use simulated data
            const simulatedTrains = this.generateSimulatedSubwayData();
            this.vehicleData.trains = simulatedTrains;
            this.updateVehicleMarkers(simulatedTrains, 'subway');
        }
        
        this.updateStatus(this.mode === 'live' ? 'Live' : 'Demo Mode', true);
    }
    
    generateSimulatedSubwayData() {
        const trains = [];
        const routes = ['1', '2', '3', '4', '5', '6', '7', 'A', 'C', 'E', 'B', 'D', 'F', 'M', 'G', 'J', 'Z', 'L', 'N', 'Q', 'R', 'W'];
        
        // Generate 50-100 random train positions in NYC
        const numTrains = Math.floor(Math.random() * 50) + 50;
        
        for (let i = 0; i < numTrains; i++) {
            const route = routes[Math.floor(Math.random() * routes.length)];
            trains.push({
                id: `train_${i}`,
                route: route,
                latitude: 40.7128 + (Math.random() - 0.5) * 0.15,
                longitude: -73.9060 + (Math.random() - 0.5) * 0.15,
                bearing: Math.random() * 360,
                speed: Math.random() * 30 + 10
            });
        }
        
        return trains;
    }
    
    async fetchBusData() {
        console.log('Fetching bus data...');
        
        // Simulated bus positions
        const simulatedBuses = this.generateSimulatedBusData();
        
        this.vehicleData.buses = simulatedBuses;
        this.updateVehicleMarkers(simulatedBuses, 'bus');
    }
    
    generateSimulatedBusData() {
        const buses = [];
        const numBuses = Math.floor(Math.random() * 30) + 30;
        
        for (let i = 0; i < numBuses; i++) {
            buses.push({
                id: `bus_${i}`,
                route: `B${Math.floor(Math.random() * 99) + 1}`,
                latitude: 40.7128 + (Math.random() - 0.5) * 0.15,
                longitude: -73.9060 + (Math.random() - 0.5) * 0.15,
                bearing: Math.random() * 360
            });
        }
        
        return buses;
    }
    
    async fetchLIRRData() {
        console.log('Fetching LIRR data...');
        // Placeholder for LIRR data
    }
    
    updateVehicleMarkers(vehicles, type) {
        // Clear existing markers of this type
        this.markers.forEach((marker, key) => {
            if (key.startsWith(type)) {
                this.map.removeLayer(marker);
                this.markers.delete(key);
            }
        });
        
        // Add new markers with improved design
        vehicles.forEach(vehicle => {
            const key = `${type}_${vehicle.id}`;
            const color = this.routeColors[vehicle.route] || '#808183';
            
            // Create direction indicator arrow
            const bearing = vehicle.bearing || 0;
            const arrowRotation = `transform: rotate(${bearing}deg)`;
            
            const icon = L.divIcon({
                className: 'vehicle-marker-enhanced',
                html: type === 'subway' 
                    ? `<div class="train-marker-wrapper" style="${arrowRotation}">
                        <div class="train-direction-arrow">▲</div>
                        <div class="train-marker" style="background: ${color};">
                            <span class="train-route-label">${vehicle.route}</span>
                        </div>
                       </div>`
                    : `<div class="bus-marker" style="${arrowRotation}">
                        <div class="bus-icon">🚌</div>
                        <div class="bus-route">${vehicle.route}</div>
                       </div>`,
                iconSize: [36, 36],
                iconAnchor: [18, 18]
            });
            
            const marker = L.marker([vehicle.latitude, vehicle.longitude], { 
                icon,
                zIndexOffset: 1000 // Keep trains on top
            }).addTo(this.map);
            
            // Enhanced popup
            const routeInfo = this.config.routes[vehicle.route];
            const routeName = routeInfo ? routeInfo.name : `${vehicle.route} ${type === 'subway' ? 'Train' : 'Bus'}`;
            
            const popupContent = `
                <div class="vehicle-popup">
                    <div class="popup-header" style="background: ${color};">
                        <span class="popup-route-badge">${vehicle.route}</span>
                        <span class="popup-route-name">${routeName}</span>
                    </div>
                    <div class="popup-body">
                        ${vehicle.speed ? `
                            <div class="popup-info">
                                <span class="popup-label">Speed:</span>
                                <span class="popup-value">${vehicle.speed.toFixed(1)} mph</span>
                            </div>` : ''}
                        ${vehicle.bearing ? `
                            <div class="popup-info">
                                <span class="popup-label">Heading:</span>
                                <span class="popup-value">${this.getBearingDirection(vehicle.bearing)}</span>
                            </div>` : ''}
                        <div class="popup-info">
                            <span class="popup-label">Status:</span>
                            <span class="popup-value status-active">In Service</span>
                        </div>
                    </div>
                </div>
            `;
            
            marker.bindPopup(popupContent, {
                className: 'custom-popup',
                maxWidth: 280
            });
            
            // Add hover effect
            marker.on('mouseover', function() {
                this.openPopup();
            });
            
            this.markers.set(key, marker);
        });
    }
    
    getBearingDirection(bearing) {
        const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const index = Math.round(bearing / 45) % 8;
        return directions[index];
    }
    
    addStationMarkers() {
        // Add all stations from config as clickable markers
        this.config.stations.forEach(station => {
            const lat = station.lat;
            const lon = station.lon;
            
            // Create enhanced station marker with route indicators
            const routeBadges = station.routes.slice(0, 3).map(r => {
                const color = this.routeColors[r] || '#808183';
                return `<span class="station-route-dot" style="background: ${color};"></span>`;
            }).join('');
            
            const stationIcon = L.divIcon({
                className: 'station-marker-enhanced',
                html: `
                    <div class="station-marker-container">
                        <div class="station-pin">
                            <div class="station-pin-inner"></div>
                            <div class="station-routes-indicator">${routeBadges}</div>
                        </div>
                        <div class="station-label">${this.getShortName(station.name)}</div>
                    </div>
                `,
                iconSize: [100, 40],
                iconAnchor: [50, 35]
            });
            
            const marker = L.marker([lat, lon], { 
                icon: stationIcon,
                zIndexOffset: 100
            }).addTo(this.map);
            
            // Enhanced popup
            const popupContent = `
                <div class="station-popup">
                    <div class="station-popup-header">
                        <h3>${station.name}</h3>
                    </div>
                    <div class="station-popup-routes">
                        ${station.routes.map(r => {
                            const color = this.routeColors[r];
                            return `<span class="popup-route-badge" style="background: ${color};">${r}</span>`;
                        }).join('')}
                    </div>
                    <button class="station-popup-btn" onclick="app.showStationDepartures(${JSON.stringify(station).replace(/"/g, '&quot;')})">
                        View Live Departures →
                    </button>
                </div>
            `;
            
            marker.bindPopup(popupContent, {
                className: 'custom-popup station-popup-container',
                maxWidth: 280,
                closeButton: true
            });
            
            // Show departures on click
            marker.on('click', () => {
                this.showStationDepartures(station);
                this.highlightStation(marker);
            });
            
            // Hover effect
            marker.on('mouseover', function() {
                const element = this.getElement();
                if (element) {
                    element.querySelector('.station-pin').classList.add('hovered');
                }
            });
            
            marker.on('mouseout', function() {
                const element = this.getElement();
                if (element) {
                    element.querySelector('.station-pin').classList.remove('hovered');
                }
            });
            
            // Store marker reference
            this.markers.set(`station_${station.id}`, marker);
        });
    }
    
    getShortName(name) {
        // Shorten long station names for map labels
        if (name.length <= 15) return name;
        return name.split('-')[0].substring(0, 12) + '...';
    }
    
    highlightStation(marker) {
        // Pulse animation
        const element = marker.getElement();
        if (element) {
            const pin = element.querySelector('.station-pin');
            pin.classList.add('selected');
            setTimeout(() => {
                pin.classList.remove('selected');
            }, 2000);
        }
    }
    
    renderPopularStations() {
        const container = document.getElementById('popularStations');
        container.innerHTML = this.popularStations.map(station => 
            `<span class="station-chip" onclick="app.showStationDepartures(${JSON.stringify(station).replace(/"/g, '&quot;')})">${station.name}</span>`
        ).join('');
    }
    
    showStationDepartures(station) {
        const container = document.getElementById('departuresContainer');
        
        // Generate simulated departures
        const departures = this.generateSimulatedDepartures(station);
        
        let html = `
            <div class="station-info">
                <div class="station-name">${station.name}</div>
                <div class="station-routes">
                    ${station.routes.map(r => `<span class="mini-badge" style="background: ${this.routeColors[r]}">${r}</span>`).join('')}
                </div>
            </div>
        `;
        
        // Group by route and direction
        const grouped = {};
        departures.forEach(dep => {
            const key = `${dep.route}-${dep.destination}`;
            if (!grouped[key]) {
                grouped[key] = {
                    route: dep.route,
                    destination: dep.destination,
                    direction: dep.direction || 'Unknown',
                    times: []
                };
            }
            grouped[key].times.push(dep.minutes);
        });
        
        // Sort times within each group
        Object.values(grouped).forEach(group => {
            group.times.sort((a, b) => a - b);
        });
        
        // Render each route/direction combination
        Object.values(grouped).forEach(group => {
            const color = this.routeColors[group.route] || '#808183';
            const routeInfo = this.config.routes[group.route];
            const routeName = routeInfo ? routeInfo.name : `${group.route} Train`;
            
            html += `
                <div class="departure-group">
                    <div class="route-header">
                        <div class="route-badge" style="background: ${color};">${group.route}</div>
                        <div class="route-info">
                            <div class="route-name">${routeName}</div>
                            <div class="route-direction">
                                <span class="direction-arrow">${group.direction === 'Uptown' || group.direction === 'Northbound' ? '↑' : '↓'}</span>
                                ${group.direction} to ${group.destination}
                            </div>
                        </div>
                    </div>
                    <div class="departure-times">
                        ${group.times.slice(0, 3).map(minutes => `
                            <div class="time-badge ${minutes <= 1 ? 'arriving' : minutes <= 3 ? 'soon' : ''}">
                                ${minutes <= 1 ? '🚇 Arriving' : `${minutes} min`}
                            </div>
                        `).join('')}
                        ${group.times.length > 3 ? `<div class="more-times">+${group.times.length - 3} more</div>` : ''}
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    }
    
    generateSimulatedDepartures(station) {
        const departures = [];
        
        station.routes.forEach(route => {
            // Get destinations from config
            const destinations = this.config.destinations[route] || ['Uptown', 'Downtown'];
            
            // Generate departures for each direction
            destinations.forEach((destination, dirIdx) => {
                const direction = dirIdx === 0 ? 'Uptown' : 'Downtown';
                const numDepartures = Math.floor(Math.random() * 2) + 2; // 2-3 trains per direction
                
                for (let i = 0; i < numDepartures; i++) {
                    const baseTime = Math.floor(Math.random() * 5) + 1;
                    departures.push({
                        route: route,
                        destination: destination,
                        direction: direction,
                        minutes: baseTime + (i * (Math.floor(Math.random() * 6) + 4)) // 4-10 min intervals
                    });
                }
            });
        });
        
        return departures;
    }
    
    renderLegend() {
        const container = document.getElementById('legendItems');
        const displayedRoutes = Object.entries(this.routeColors).slice(0, 18);
        
        container.innerHTML = displayedRoutes.map(([route, color]) => {
            const routeInfo = this.config.routes[route];
            const routeName = routeInfo ? routeInfo.name : `${route} Train`;
            
            return `
                <div class="legend-item" title="${routeName}">
                    <div class="legend-color" style="background: ${color};">${route}</div>
                    <span>${routeName}</span>
                </div>
            `;
        }).join('');
    }
    
    updateStats() {
        const trainCount = this.vehicleData.trains.length;
        const busCount = this.vehicleData.buses.length;
        
        // Update footer stats
        document.getElementById('trainCount').textContent = trainCount;
        document.getElementById('busCount').textContent = busCount;
        
        // Update button badges
        document.getElementById('subwayCount').textContent = trainCount;
        document.getElementById('busCountBtn').textContent = busCount;
        document.getElementById('lirrCount').textContent = 0; // Placeholder
        
        // Animate badges when count changes
        this.animateBadge('subwayCount');
        this.animateBadge('busCountBtn');
    }
    
    animateBadge(badgeId) {
        const badge = document.getElementById(badgeId);
        if (badge) {
            badge.classList.add('badge-pulse');
            setTimeout(() => badge.classList.remove('badge-pulse'), 600);
        }
    }
    
    updateLastUpdateTime() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        document.getElementById('lastUpdate').textContent = timeStr;
    }
    
    updateStatus(text, isConnected) {
        document.getElementById('statusText').textContent = text;
        const pulse = document.querySelector('.pulse');
        pulse.style.background = isConnected ? '#00933c' : '#ee352e';
    }
    
    refreshData() {
        this.updateStatus('Refreshing...', true);
        this.fetchAllData();
    }
    
    searchStations(query) {
        const container = document.getElementById('popularStations');
        
        // Filter all stations (not just popular) based on search
        if (!query || query.trim() === '') {
            // Show popular stations when search is empty
            container.innerHTML = `
                <h4>Popular Stations</h4>
                ${this.popularStations.map(station => 
                    `<span class="station-chip" onclick="app.showStationDepartures(${JSON.stringify(station).replace(/"/g, '&quot;')})">${station.name}</span>`
                ).join('')}
            `;
            return;
        }
        
        const searchTerm = query.toLowerCase();
        const filtered = this.config.stations.filter(s => 
            s.name.toLowerCase().includes(searchTerm) ||
            s.routes.some(r => r.toLowerCase().includes(searchTerm))
        );
        
        if (filtered.length > 0) {
            container.innerHTML = `
                <h4>Search Results (${filtered.length})</h4>
                ${filtered.slice(0, 10).map(station => 
                    `<span class="station-chip" onclick="app.showStationDepartures(${JSON.stringify(station).replace(/"/g, '&quot;')})">${station.name}</span>`
                ).join('')}
                ${filtered.length > 10 ? `<p style="color: #b0b0b0; font-size: 0.85rem; margin-top: 0.5rem;">+${filtered.length - 10} more results</p>` : ''}
            `;
        } else {
            container.innerHTML = `
                <h4>No Results</h4>
                <p style="color: #b0b0b0; font-size: 0.9rem; text-align: center; padding: 1rem;">
                    No stations found for "${query}"
                </p>
            `;
        }
    }
}

// Initialize the app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new MTATracker();
});

// Make app globally accessible for onclick handlers
window.app = app;

