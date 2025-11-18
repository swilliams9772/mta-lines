// GTFS Realtime Protocol Buffer definitions
// This is a simplified version for parsing MTA feeds

const transit_realtime = {
    FeedMessage: function() {
        this.header = null;
        this.entity = [];
    },
    
    FeedHeader: function() {
        this.gtfs_realtime_version = "";
        this.timestamp = 0;
    },
    
    FeedEntity: function() {
        this.id = "";
        this.is_deleted = false;
        this.trip_update = null;
        this.vehicle = null;
        this.alert = null;
    },
    
    TripUpdate: function() {
        this.trip = null;
        this.vehicle = null;
        this.stop_time_update = [];
        this.timestamp = 0;
    },
    
    VehiclePosition: function() {
        this.trip = null;
        this.vehicle = null;
        this.position = null;
        this.current_stop_sequence = 0;
        this.stop_id = "";
        this.current_status = 0;
        this.timestamp = 0;
    },
    
    Position: function() {
        this.latitude = 0;
        this.longitude = 0;
        this.bearing = 0;
        this.speed = 0;
    },
    
    TripDescriptor: function() {
        this.trip_id = "";
        this.route_id = "";
        this.direction_id = 0;
        this.start_time = "";
        this.start_date = "";
    },
    
    VehicleDescriptor: function() {
        this.id = "";
        this.label = "";
        this.license_plate = "";
    },
    
    StopTimeUpdate: function() {
        this.stop_sequence = 0;
        this.stop_id = "";
        this.arrival = null;
        this.departure = null;
    },
    
    StopTimeEvent: function() {
        this.delay = 0;
        this.time = 0;
        this.uncertainty = 0;
    }
};

// Helper function to parse GTFS-RT protobuf data
async function parseGTFSRealtimeFeed(arrayBuffer) {
    try {
        // Load the GTFS-RT protobuf definition
        const root = await protobuf.load('https://cdn.jsdelivr.net/gh/google/transit@master/gtfs-realtime/proto/gtfs-realtime.proto');
        const FeedMessage = root.lookupType('transit_realtime.FeedMessage');
        
        // Decode the message
        const message = FeedMessage.decode(new Uint8Array(arrayBuffer));
        return FeedMessage.toObject(message);
    } catch (error) {
        console.error('Error parsing GTFS-RT feed:', error);
        return null;
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { transit_realtime, parseGTFSRealtimeFeed };
}

