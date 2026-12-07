
import { TelemetryBroker } from "./TelemetryBroker.js";

// Create the broker
const broker = new TelemetryBroker();

// Listen for errors
broker.on("error", (error) => {
    console.log("ERROR:", error.message);
});

// Listen for critical readings
broker.on("telemetry:critical", (data) => {
    console.log("CRITICAL ALERT:", data);
});

// Listen for normal readings
broker.on("telemetry:normal", (data) => {
    console.log("NORMAL READING:", data);
});

// Test normal reading
broker.ingestPacket({
    sensorId: "SENSOR-001",
    reading: 30,
    unit: "Celsius"
});

// Test critical reading
broker.ingestPacket({
    sensorId: "SENSOR-002",
    reading: 90,
    unit: "Celsius"
});

// Test invalid reading
broker.ingestPacket({
    sensorId: "",
    reading: 90,
    unit: "Celsius"
});
