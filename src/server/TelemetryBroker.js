
import { EventEmitter } from "node:events";

/**
 * Receives and processes sensor information.
 */
export class TelemetryBroker extends EventEmitter {

    constructor() {
        super();

        // Critical reading starts at 80
        this.criticalThreshold = 80;
    }

    /**
     * Receives and validates a sensor packet.
     */
    /**
 * Validates an incoming sensor packet and emits the correct telemetry event.
 * @param {Object} packet - The sensor data received from the device.
 */

    ingestPacket(packet) {

        // Check if packet is valid
        if (
            !packet ||
            typeof packet.sensorId !== "string" ||
            packet.sensorId.trim() === "" ||
            typeof packet.reading !== "number" ||
            !Number.isFinite(packet.reading) ||
            typeof packet.unit !== "string" ||
            packet.unit.trim() === ""
        ) {

            // Send an error event
            this.emit(
                "error",
                new TypeError("Invalid sensor packet")
            );

            return false;
        }

        // Prepare sensor information
        const telemetry = {
            sensorId: packet.sensorId,
            reading: packet.reading,
            unit: packet.unit
        };

        // Check if reading is critical
        if (packet.reading >= this.criticalThreshold) {

            this.emit("telemetry:critical", telemetry);

        } else {

            this.emit("telemetry:normal", telemetry);

        }

        return true;
    }

    /**
     * Sends sensor information to a server.
     */
    async forwardPacket(url, packet) {

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(packet)
        });

        // Check for HTTP errors
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        return await response.json();
    }

    /**
     * Removes all active event listeners.
     */
    shutdown() {
        this.removeAllListeners();
        console.log("TelemetryBroker shut down.");
    }

}
