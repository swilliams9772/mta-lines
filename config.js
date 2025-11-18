// Configuration for MTA Tracker

const CONFIG = {
    // API Mode: 'demo' or 'live'
    // 'demo' uses simulated data
    // 'live' connects to real MTA APIs via proxy server
    mode: 'demo', // Change to 'live' when server is running
    
    // API Base URL (for live mode)
    apiBaseUrl: 'http://localhost:3000/api',
    
    // Update intervals (milliseconds)
    updateInterval: 30000, // 30 seconds
    
    // Map settings
    map: {
        center: [40.7128, -73.9060], // NYC coordinates
        zoom: 12,
        minZoom: 10,
        maxZoom: 18
    },
    
    // NYC Subway Stations with real coordinates - Comprehensive List
    stations: [
        // MANHATTAN - Lower Manhattan
        { name: 'South Ferry', id: '142', lat: 40.7020, lon: -74.0134, routes: ['1'] },
        { name: 'Rector St', id: '140', lat: 40.7073, lon: -74.0134, routes: ['1'] },
        { name: 'Cortlandt St', id: '138', lat: 40.7109, lon: -74.0121, routes: ['1'] },
        { name: 'Chambers St', id: 'A32', lat: 40.7149, lon: -74.0088, routes: ['1', '2', '3', 'A', 'C', 'E'] },
        { name: 'Franklin St', id: '136', lat: 40.7191, lon: -74.0067, routes: ['1'] },
        { name: 'Canal St', id: 'R20', lat: 40.7189, lon: -74.0062, routes: ['1', '6', 'J', 'N', 'Q', 'R', 'W', 'Z'] },
        { name: 'Houston St', id: '132', lat: 40.7281, lon: -74.0056, routes: ['1'] },
        { name: 'Christopher St-Sheridan Sq', id: '130', lat: 40.7338, lon: -74.0027, routes: ['1'] },
        { name: '14 St', id: '128', lat: 40.7394, lon: -74.0001, routes: ['1', '2', '3'] },
        { name: '18 St', id: '126', lat: 40.7411, lon: -73.9979, routes: ['1'] },
        { name: '23 St', id: '124', lat: 40.7437, lon: -73.9956, routes: ['1'] },
        { name: '28 St', id: '122', lat: 40.7475, lon: -73.9933, routes: ['1'] },
        { name: '34 St-Penn Station', id: 'A28', lat: 40.7505, lon: -73.9934, routes: ['1', '2', '3', 'A', 'C', 'E'] },
        { name: 'Times Sq-42 St', id: '127', lat: 40.7580, lon: -73.9855, routes: ['1', '2', '3', '7', 'N', 'Q', 'R', 'W', 'S'] },
        { name: '50 St', id: '118', lat: 40.7618, lon: -73.9835, routes: ['1'] },
        { name: 'Columbus Circle-59 St', id: 'A25', lat: 40.7682, lon: -73.9819, routes: ['1', '2', 'A', 'B', 'C', 'D'] },
        { name: '66 St-Lincoln Center', id: '116', lat: 40.7738, lon: -73.9824, routes: ['1'] },
        { name: '72 St', id: '115', lat: 40.7782, lon: -73.9816, routes: ['1', '2', '3'] },
        { name: '79 St', id: '113', lat: 40.7839, lon: -73.9798, routes: ['1'] },
        { name: '86 St', id: '112', lat: 40.7885, lon: -73.9763, routes: ['1'] },
        { name: '96 St', id: '110', lat: 40.7944, lon: -73.9723, routes: ['1', '2', '3'] },
        { name: '103 St', id: '109', lat: 40.7990, lon: -73.9683, routes: ['1'] },
        { name: '110 St', id: '108', lat: 40.8030, lon: -73.9644, routes: ['1'] },
        { name: '116 St-Columbia University', id: '107', lat: 40.8076, lon: -73.9640, routes: ['1'] },
        { name: '125 St', id: '106', lat: 40.8153, lon: -73.9584, routes: ['1'] },
        { name: '137 St-City College', id: '104', lat: 40.8220, lon: -73.9532, routes: ['1'] },
        { name: '145 St', id: '103', lat: 40.8262, lon: -73.9505, routes: ['1'] },
        { name: '157 St', id: '102', lat: 40.8339, lon: -73.9449, routes: ['1'] },
        { name: '168 St', id: '101', lat: 40.8404, lon: -73.9400, routes: ['1', 'A', 'C'] },
        { name: '181 St', id: '100', lat: 40.8495, lon: -73.9338, routes: ['1'] },
        { name: '191 St', id: '99', lat: 40.8550, lon: -73.9293, routes: ['1'] },
        { name: 'Dyckman St', id: '98', lat: 40.8604, lon: -73.9273, routes: ['1'] },
        { name: '207 St', id: '97', lat: 40.8648, lon: -73.9187, routes: ['1'] },
        { name: '215 St', id: '96', lat: 40.8694, lon: -73.9152, routes: ['1'] },
        { name: '225 St', id: '95', lat: 40.8749, lon: -73.9106, routes: ['1'] },
        { name: '231 St', id: '94', lat: 40.8788, lon: -73.9047, routes: ['1'] },
        { name: '238 St', id: '93', lat: 40.8847, lon: -73.9008, routes: ['1'] },
        { name: 'Van Cortlandt Park-242 St', id: '92', lat: 40.8893, lon: -73.8987, routes: ['1'] },
        
        // MANHATTAN - East Side IRT (4/5/6)
        { name: 'Brooklyn Bridge-City Hall', id: '626', lat: 40.7127, lon: -74.0040, routes: ['4', '5', '6'] },
        { name: 'Fulton St', id: '629', lat: 40.7098, lon: -74.0070, routes: ['2', '3', '4', '5', 'A', 'C', 'J', 'Z'] },
        { name: 'Wall St', id: '628', lat: 40.7074, lon: -74.0090, routes: ['4', '5'] },
        { name: 'Bowling Green', id: '627', lat: 40.7049, lon: -74.0140, routes: ['4', '5'] },
        { name: 'Bleecker St', id: '632', lat: 40.7259, lon: -73.9946, routes: ['6'] },
        { name: 'Spring St', id: '631', lat: 40.7223, lon: -73.9973, routes: ['6'] },
        { name: 'Canal St', id: '630', lat: 40.7189, lon: -74.0003, routes: ['6'] },
        { name: 'Astor Pl', id: '634', lat: 40.7300, lon: -73.9911, routes: ['6'] },
        { name: 'Union Square-14 St', id: '635', lat: 40.7347, lon: -73.9897, routes: ['4', '5', '6', 'L', 'N', 'Q', 'R', 'W'] },
        { name: '23 St', id: '636', lat: 40.7396, lon: -73.9865, routes: ['6'] },
        { name: '28 St', id: '637', lat: 40.7437, lon: -73.9845, routes: ['6'] },
        { name: '33 St', id: '638', lat: 40.7460, lon: -73.9821, routes: ['6'] },
        { name: 'Grand Central-42 St', id: '631', lat: 40.7527, lon: -73.9772, routes: ['4', '5', '6', '7', 'S'] },
        { name: '51 St', id: '640', lat: 40.7572, lon: -73.9718, routes: ['6'] },
        { name: '59 St', id: '621', lat: 40.7625, lon: -73.9675, routes: ['4', '5', '6', 'N', 'R', 'W'] },
        { name: '68 St-Hunter College', id: '642', lat: 40.7683, lon: -73.9642, routes: ['6'] },
        { name: '77 St', id: '643', lat: 40.7738, lon: -73.9595, routes: ['6'] },
        { name: '86 St', id: '644', lat: 40.7794, lon: -73.9554, routes: ['4', '5', '6'] },
        { name: '96 St', id: '645', lat: 40.7850, lon: -73.9514, routes: ['6'] },
        { name: '103 St', id: '646', lat: 40.7906, lon: -73.9474, routes: ['6'] },
        { name: '110 St', id: '647', lat: 40.7950, lon: -73.9443, routes: ['6'] },
        { name: '116 St', id: '648', lat: 40.7995, lon: -73.9412, routes: ['6'] },
        { name: '125 St', id: '621', lat: 40.8075, lon: -73.9372, routes: ['4', '5', '6'] },
        
        // MANHATTAN - 7 Train (Flushing Line)
        { name: '34 St-Hudson Yards', id: '726', lat: 40.7557, lon: -74.0014, routes: ['7'] },
        { name: 'Times Sq-42 St', id: '725', lat: 40.7558, lon: -73.9872, routes: ['7'] },
        { name: '5 Av', id: '724', lat: 40.7536, lon: -73.9816, routes: ['7'] },
        
        // MANHATTAN - 8th Ave (A/C/E)
        { name: 'World Trade Center', id: 'E01', lat: 40.7126, lon: -74.0099, routes: ['E'] },
        { name: 'Spring St', id: 'A32', lat: 40.7263, lon: -74.0038, routes: ['C', 'E'] },
        { name: '14 St', id: 'A31', lat: 40.7389, lon: -74.0006, routes: ['A', 'C', 'E'] },
        { name: '23 St', id: 'A30', lat: 40.7456, lon: -73.9982, routes: ['C', 'E'] },
        { name: '50 St', id: 'A27', lat: 40.7625, lon: -73.9857, routes: ['C', 'E'] },
        { name: '125 St', id: 'A24', lat: 40.8079, lon: -73.9522, routes: ['A', 'C', 'D'] },
        { name: '145 St', id: 'A22', lat: 40.8249, lon: -73.9363, routes: ['A', 'C'] },
        { name: '155 St', id: 'A21', lat: 40.8306, lon: -73.9319, routes: ['C'] },
        { name: '163 St-Amsterdam Av', id: 'A20', lat: 40.8362, lon: -73.9395, routes: ['C'] },
        { name: '168 St-Washington Hts', id: 'A19', lat: 40.8404, lon: -73.9400, routes: ['A', 'C'] },
        { name: '175 St', id: 'A18', lat: 40.8468, lon: -73.9398, routes: ['A'] },
        { name: '181 St', id: 'A17', lat: 40.8512, lon: -73.9373, routes: ['A'] },
        { name: '190 St', id: 'A16', lat: 40.8589, lon: -73.9334, routes: ['A'] },
        { name: 'Inwood-207 St', id: 'A15', lat: 40.8682, lon: -73.9197, routes: ['A'] },
        
        // MANHATTAN - 6th Ave (B/D/F/M)
        { name: 'Herald Square-34 St', id: 'D16', lat: 40.7498, lon: -73.9880, routes: ['B', 'D', 'F', 'M', 'N', 'Q', 'R', 'W'] },
        { name: '47-50 Sts-Rockefeller Ctr', id: 'D17', lat: 40.7589, lon: -73.9810, routes: ['B', 'D', 'F', 'M'] },
        { name: 'Lexington Av/53 St', id: 'E01', lat: 40.7575, lon: -73.9689, routes: ['E', 'M'] },
        { name: '57 St', id: 'D19', lat: 40.7643, lon: -73.9785, routes: ['F'] },
        
        // BROOKLYN - Major Hubs
        { name: 'Atlantic Av-Barclays Ctr', id: 'D26', lat: 40.6847, lon: -73.9777, routes: ['2', '3', '4', '5', 'B', 'D', 'N', 'Q', 'R'] },
        { name: 'Jay St-MetroTech', id: 'A41', lat: 40.6922, lon: -73.9873, routes: ['A', 'C', 'F', 'R'] },
        { name: 'DeKalb Av', id: 'R30', lat: 40.6904, lon: -73.9817, routes: ['B', 'D', 'N', 'Q', 'R'] },
        { name: 'Hoyt-Schermerhorn Sts', id: 'A42', lat: 40.6888, lon: -73.9851, routes: ['A', 'C', 'G'] },
        { name: 'Borough Hall', id: 'R31', lat: 40.6927, lon: -73.9902, routes: ['2', '3', '4', '5', 'R'] },
        { name: 'Court St', id: 'R32', lat: 40.6944, lon: -73.9915, routes: ['R'] },
        { name: 'Prospect Park', id: 'D27', lat: 40.6615, lon: -73.9624, routes: ['B', 'Q', 'S'] },
        { name: 'Coney Island-Stillwell Av', id: 'D43', lat: 40.5775, lon: -73.9814, routes: ['D', 'F', 'N', 'Q'] },
        
        // BROOKLYN - L Train (14th St-Canarsie Line)
        { name: '8 Av', id: 'L01', lat: 40.7394, lon: -74.0027, routes: ['L'] },
        { name: '6 Av', id: 'L02', lat: 40.7374, lon: -73.9963, routes: ['L'] },
        { name: 'Union Sq-14 St', id: 'L03', lat: 40.7353, lon: -73.9906, routes: ['L'] },
        { name: '3 Av', id: 'L05', lat: 40.7326, lon: -73.9865, routes: ['L'] },
        { name: '1 Av', id: 'L06', lat: 40.7307, lon: -73.9815, routes: ['L'] },
        { name: 'Bedford Av', id: 'L24', lat: 40.7173, lon: -73.9567, routes: ['L'] },
        { name: 'Lorimer St', id: 'L25', lat: 40.7142, lon: -73.9501, routes: ['L'] },
        { name: 'Graham Av', id: 'L26', lat: 40.7140, lon: -73.9441, routes: ['L'] },
        { name: 'Grand St', id: 'L27', lat: 40.7119, lon: -73.9403, routes: ['L'] },
        { name: 'Montrose Av', id: 'L28', lat: 40.7076, lon: -73.9397, routes: ['L'] },
        { name: 'Morgan Av', id: 'L29', lat: 40.7063, lon: -73.9333, routes: ['L'] },
        { name: 'Jefferson St', id: 'L30', lat: 40.7066, lon: -73.9226, routes: ['L'] },
        { name: 'DeKalb Av', id: 'L31', lat: 40.7037, lon: -73.9182, routes: ['L'] },
        { name: 'Myrtle-Wyckoff Avs', id: 'L32', lat: 40.6995, lon: -73.9114, routes: ['L', 'M'] },
        { name: 'Halsey St', id: 'L33', lat: 40.6956, lon: -73.9046, routes: ['L'] },
        { name: 'Wilson Av', id: 'L34', lat: 40.6886, lon: -73.9038, routes: ['L'] },
        { name: 'Bushwick Av-Aberdeen St', id: 'L35', lat: 40.6828, lon: -73.9052, routes: ['L'] },
        { name: 'Broadway Junction', id: 'L36', lat: 40.6782, lon: -73.9052, routes: ['L'] },
        { name: 'Atlantic Av', id: 'L37', lat: 40.6753, lon: -73.9036, routes: ['L'] },
        { name: 'Sutter Av', id: 'L38', lat: 40.6694, lon: -73.9013, routes: ['L'] },
        { name: 'Livonia Av', id: 'L39', lat: 40.6641, lon: -73.9003, routes: ['L'] },
        { name: 'New Lots Av', id: 'L40', lat: 40.6588, lon: -73.8993, routes: ['L'] },
        { name: 'East 105 St', id: 'L41', lat: 40.6501, lon: -73.8989, routes: ['L'] },
        { name: 'Canarsie-Rockaway Pkwy', id: 'L42', lat: 40.6467, lon: -73.9019, routes: ['L'] },
        
        // QUEENS - 7 Train Continuation
        { name: 'Queensboro Plaza', id: '718', lat: 40.7503, lon: -73.9401, routes: ['7', 'N', 'W'] },
        { name: '33 St-Rawson St', id: '717', lat: 40.7446, lon: -73.9308, routes: ['7'] },
        { name: '40 St-Lowery St', id: '716', lat: 40.7436, lon: -73.9241, routes: ['7'] },
        { name: '46 St-Bliss St', id: '715', lat: 40.7435, lon: -73.9178, routes: ['7'] },
        { name: '52 St', id: '714', lat: 40.7440, lon: -73.9122, routes: ['7'] },
        { name: '61 St-Woodside', id: '713', lat: 40.7456, lon: -73.9021, routes: ['7'] },
        { name: '69 St', id: '712', lat: 40.7467, lon: -73.8962, routes: ['7'] },
        { name: 'Jackson Hts-Roosevelt Av', id: '711', lat: 40.7465, lon: -73.8914, routes: ['7', 'E', 'F', 'M', 'R'] },
        { name: '82 St-Jackson Hts', id: '710', lat: 40.7478, lon: -73.8834, routes: ['7'] },
        { name: '90 St-Elmhurst Av', id: '709', lat: 40.7484, lon: -73.8765, routes: ['7'] },
        { name: 'Junction Blvd', id: '708', lat: 40.7494, lon: -73.8693, routes: ['7'] },
        { name: '103 St-Corona Plaza', id: '707', lat: 40.7498, lon: -73.8628, routes: ['7'] },
        { name: '111 St', id: '706', lat: 40.7518, lon: -73.8554, routes: ['7'] },
        { name: 'Mets-Willets Point', id: '705', lat: 40.7547, lon: -73.8456, routes: ['7'] },
        { name: 'Flushing-Main St', id: '701', lat: 40.7596, lon: -73.8303, routes: ['7'] },
        
        // QUEENS - E/F/M/R Lines
        { name: 'Queens Plaza', id: 'G21', lat: 40.7489, lon: -73.9371, routes: ['E', 'M', 'R'] },
        { name: 'Court Sq-23 St', id: 'G22', lat: 40.7469, lon: -73.9452, routes: ['E', 'M'] },
        { name: 'Lexington Av/63 St', id: 'F09', lat: 40.7645, lon: -73.9660, routes: ['F', 'Q'] },
        { name: 'Forest Hills-71 Av', id: 'G14', lat: 40.7217, lon: -73.8448, routes: ['E', 'F', 'M', 'R'] },
        { name: 'Jamaica-179 St', id: 'F11', lat: 40.7125, lon: -73.7836, routes: ['F'] },
        { name: 'Jamaica Center-Parsons/Archer', id: 'G06', lat: 40.7025, lon: -73.8012, routes: ['E', 'J', 'Z'] },
        
        // BRONX - Major Stations
        { name: 'Yankee Stadium-161 St', id: '415', lat: 40.8276, lon: -73.9258, routes: ['4', 'B', 'D'] },
        { name: '149 St-Grand Concourse', id: '418', lat: 40.8181, lon: -73.9273, routes: ['2', '4', '5'] },
        { name: '3 Av-149 St', id: 'D09', lat: 40.8164, lon: -73.9172, routes: ['2', '5'] },
        { name: 'Fordham Rd', id: '411', lat: 40.8617, lon: -73.8976, routes: ['4'] },
        { name: 'Pelham Bay Park', id: '601', lat: 40.8527, lon: -73.8282, routes: ['6'] },
        { name: 'Woodlawn', id: '401', lat: 40.8957, lon: -73.8784, routes: ['4'] },
        { name: 'Bedford Park Blvd-Lehman College', id: 'D13', lat: 40.8738, lon: -73.8900, routes: ['4'] },
        { name: 'Burnside Av', id: '414', lat: 40.8531, lon: -73.9077, routes: ['4'] },
        
        // STATEN ISLAND
        { name: 'St George', id: 'S01', lat: 40.6439, lon: -74.0738, routes: ['SIR'] },
        { name: 'Tompkinsville', id: 'S02', lat: 40.6369, lon: -74.0751, routes: ['SIR'] },
        { name: 'Tottenville', id: 'S31', lat: 40.5407, lon: -74.2397, routes: ['SIR'] }
    ],
    
    // Subway route information
    routes: {
        '1': { name: '1 Train', color: '#EE352E', type: 'subway' },
        '2': { name: '2 Train', color: '#EE352E', type: 'subway' },
        '3': { name: '3 Train', color: '#EE352E', type: 'subway' },
        '4': { name: '4 Train', color: '#00933C', type: 'subway' },
        '5': { name: '5 Train', color: '#00933C', type: 'subway' },
        '6': { name: '6 Train', color: '#00933C', type: 'subway' },
        '7': { name: '7 Train', color: '#B933AD', type: 'subway' },
        'A': { name: 'A Train', color: '#0039A6', type: 'subway' },
        'C': { name: 'C Train', color: '#0039A6', type: 'subway' },
        'E': { name: 'E Train', color: '#0039A6', type: 'subway' },
        'B': { name: 'B Train', color: '#FF6319', type: 'subway' },
        'D': { name: 'D Train', color: '#FF6319', type: 'subway' },
        'F': { name: 'F Train', color: '#FF6319', type: 'subway' },
        'M': { name: 'M Train', color: '#FF6319', type: 'subway' },
        'G': { name: 'G Train', color: '#6CBE45', type: 'subway' },
        'J': { name: 'J Train', color: '#996633', type: 'subway' },
        'Z': { name: 'Z Train', color: '#996633', type: 'subway' },
        'L': { name: 'L Train', color: '#A7A9AC', type: 'subway' },
        'N': { name: 'N Train', color: '#FCCC0A', type: 'subway' },
        'Q': { name: 'Q Train', color: '#FCCC0A', type: 'subway' },
        'R': { name: 'R Train', color: '#FCCC0A', type: 'subway' },
        'W': { name: 'W Train', color: '#FCCC0A', type: 'subway' },
        'S': { name: 'S Shuttle', color: '#808183', type: 'subway' },
        'SIR': { name: 'Staten Island Railway', color: '#0039A6', type: 'subway' }
    },
    
    // Destination mappings for each route
    destinations: {
        '1': ['Van Cortlandt Park-242 St', 'South Ferry'],
        '2': ['Wakefield-241 St', 'Flatbush Av-Brooklyn College'],
        '3': ['Harlem-148 St', 'New Lots Av'],
        '4': ['Woodlawn', 'Crown Hts-Utica Av'],
        '5': ['Eastchester-Dyre Av', 'Flatbush Av-Brooklyn College'],
        '6': ['Pelham Bay Park', 'Brooklyn Bridge-City Hall'],
        '7': ['Flushing-Main St', '34 St-Hudson Yards'],
        'A': ['Inwood-207 St', 'Far Rockaway-Mott Av'],
        'C': ['168 St', 'Euclid Av'],
        'E': ['Jamaica Center-Parsons/Archer', 'World Trade Center'],
        'B': ['Bedford Park Blvd', 'Brighton Beach'],
        'D': ['Norwood-205 St', 'Coney Island-Stillwell Av'],
        'F': ['Jamaica-179 St', 'Coney Island-Stillwell Av'],
        'M': ['Metropolitan Av', 'Middle Village-Metropolitan Av'],
        'G': ['Court Sq', 'Church Av'],
        'J': ['Jamaica Center-Parsons/Archer', 'Broad St'],
        'Z': ['Jamaica Center-Parsons/Archer', 'Broad St'],
        'L': ['8 Av', 'Canarsie-Rockaway Pkwy'],
        'N': ['Astoria-Ditmars Blvd', 'Coney Island-Stillwell Av'],
        'Q': ['96 St', 'Coney Island-Stillwell Av'],
        'R': ['Forest Hills-71 Av', 'Bay Ridge-95 St'],
        'W': ['Astoria-Ditmars Blvd', 'Whitehall St-South Ferry'],
        'S': ['Times Sq-42 St', 'Grand Central-42 St']
    },
    
    // UI Settings
    ui: {
        animationDuration: 300,
        markerSize: 24,
        stationMarkerSize: 16,
        maxDeparturesPerRoute: 5
    },
    
    // Feature flags
    features: {
        showBuses: true,
        showSubway: true,
        showLIRR: true,
        showMetroNorth: false,
        showStationMarkers: true,
        showRoutePaths: false, // Future feature
        showHeatmap: false // Future feature
    }
};

// Export config
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}

