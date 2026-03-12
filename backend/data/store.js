const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

// In-memory data structures
let store = {
    users: [],
    menu: [],
    orders: [],
    activityLog: [],
    notifications: []
};

// Load existing data if file exists
if (fs.existsSync(DATA_FILE)) {
    try {
        const rawData = fs.readFileSync(DATA_FILE, 'utf8');
        const parsedData = JSON.parse(rawData);
        store = { ...store, ...parsedData };
        console.log('Successfully loaded persisted data from data.json');
    } catch (err) {
        console.error('Error parsing data.json, starting with clean memory. Error:', err);
    }
}

// Function to synchronously persist to disk so state survives restarts
const saveToDisk = () => {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2));
    } catch (err) {
        console.error('Failed to write to data.json:', err);
    }
};

module.exports = {
    store,
    saveToDisk
};
