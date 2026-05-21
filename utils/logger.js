const fs = require('fs');
const path = require('path');

class Logger {
    static log(message, level = 'INFO') {
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] [${level}] ${message}`;
        console.log(logMessage);
        // Optionally write to file
        const logFile = path.join(__dirname, '..', 'logs', 'test.log');
        fs.appendFileSync(logFile, logMessage + '\n');
    }

    static info(message) {
        this.log(message, 'INFO');
    }

    static error(message) {
        this.log(message, 'ERROR');
    }

    static warn(message) {
        this.log(message, 'WARN');
    }
}

module.exports = Logger;