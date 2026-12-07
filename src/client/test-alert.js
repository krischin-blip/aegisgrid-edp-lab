
import { AlertStateModel, EVENTS }
from "./AlertStateModel.js";

// Create the alert model
const model = new AlertStateModel();

// Listen for triggered alerts
model.addEventListener(EVENTS.ALERT_TRIGGERED, (event) => {
    console.log("NEW ALERT:");
    console.log(event.detail);
});

// Listen for resolved alerts
model.addEventListener(EVENTS.ALERT_RESOLVED, (event) => {
    console.log("RESOLVED ALERT:");
    console.log(event.detail);
});

// Trigger an alert
model.triggerAlert(
    "INC-001",
    "CRITICAL",
    "High temperature detected"
);

// Resolve the alert
model.resolveAlert("INC-001");
