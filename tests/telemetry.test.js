
import test from "node:test";
import assert from "node:assert/strict";
import { TelemetryBroker } from "../src/server/TelemetryBroker.js";

test("should forward telemetry successfully", async () => {
    const broker = new TelemetryBroker();

    const originalFetch = global.fetch;

   global.fetch = async (url, options) => {
    assert.equal(url, "https://example.com/telemetry");
    assert.equal(options.method, "POST");

    const sentData = JSON.parse(options.body);

    assert.equal(sentData.sensorId, "SENSOR-1");
    assert.equal(sentData.reading, 50);
    assert.equal(sentData.unit, "C");

    return {
        ok: true,
        status: 200,
        json: async () => ({ message: "Telemetry received" })
    };
};

    try {
        const response = await broker.forwardPacket(
            "https://example.com/telemetry",
            { sensorId: "SENSOR-1", reading: 50, unit: "C" }
        );

        assert.equal(response.message, "Telemetry received");
    } finally {
        global.fetch = originalFetch;
    }

    broker.shutdown();
});

test("should handle HTTP 500 failure", async () => {
    const broker = new TelemetryBroker();

    const originalFetch = global.fetch;

    global.fetch = async () => ({
        ok: false,
        status: 500
    });

    try {
        await assert.rejects(
            broker.forwardPacket(
                "https://example.com/telemetry",
                { sensorId: "SENSOR-1", reading: 50, unit: "C" }
            ),
            /HTTP error: 500/
        );
    } finally {
        global.fetch = originalFetch;
    }

    broker.shutdown();
});
