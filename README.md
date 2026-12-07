
# AegisGrid - Incident Telemetry and Alert System

## Project Description

AegisGrid is a simple incident telemetry and alert system. It receives sensor readings, checks if the readings are critical, and sends alerts when needed.

## Features

- Creates and resolves emergency alerts.
- Uses EventTarget for client-side events.
- Uses EventEmitter for server-side telemetry.
- Validates sensor information.
- Detects normal and critical readings.
- Forwards telemetry using Fetch API.
- Handles HTTP errors.
- Includes automated tests using Node.js.

## System Architecture

```text
Sensor Data
    |
    v
TelemetryBroker
    |
    v
Validate Sensor Packet
    |
    v
Normal or Critical Event
    |
    v
AlertStateModel
    |
    v
IncidentWidget
    |
    v
User Dashboard
```

## Event Topics

| Event | Description |
|---|---|
| alert:triggered | Creates a new alert |
| alert:resolved | Resolves an alert |
| telemetry:normal | Normal sensor reading |
| telemetry:critical | Critical sensor reading |
| error | Invalid sensor packet |

## Installation

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

## Running Tests

Run this command:

```bash
npm test
```

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- EventTarget
- EventEmitter
- Node.js Test Runner
- Git and GitHub
