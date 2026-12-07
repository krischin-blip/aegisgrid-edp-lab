
import test from "node:test";
import assert from "node:assert/strict";
import { AlertStateModel, EVENTS } from "../src/client/AlertStateModel.js";

test("should trigger an alert", () => {
    const model = new AlertStateModel();

    let receivedAlert = null;

    model.addEventListener(EVENTS.ALERT_TRIGGERED, (event) => {
        receivedAlert = event.detail;
    });

    model.triggerAlert("INC-1", "CRITICAL", "High temperature");

    assert.equal(receivedAlert.incidentId, "INC-1");
    assert.equal(receivedAlert.severity, "CRITICAL");
    assert.equal(receivedAlert.message, "High temperature");
    assert.ok(receivedAlert.timestamp);
});

test("should resolve an alert", () => {
    const model = new AlertStateModel();

    model.triggerAlert("INC-2", "HIGH", "Sensor warning");

    let resolvedId = null;

    model.addEventListener(EVENTS.ALERT_RESOLVED, (event) => {
        resolvedId = event.detail.incidentId;
    });

    const result = model.resolveAlert("INC-2");

    assert.equal(result, true);
    assert.equal(resolvedId, "INC-2");
});
