
/**
 * Standard event names for the alert system.
 */
export const EVENTS = {
    ALERT_TRIGGERED: "alert:triggered",
    ALERT_RESOLVED: "alert:resolved"
};

/**
 * Manages emergency alerts using EventTarget.
 */
export class AlertStateModel extends EventTarget {

    constructor() {
        super();

        // Store all active alerts
        this.alerts = new Map();
    }

    /**
     * Create and trigger a new alert.
     */
    triggerAlert(incidentId, severity, message) {

        const alert = {
            incidentId,
            severity,
            message,
            timestamp: new Date().toISOString()
        };

        // Save the alert
        this.alerts.set(incidentId, alert);

        // Send a custom event
        const event = new CustomEvent(
            EVENTS.ALERT_TRIGGERED,
            {
                bubbles: true,
                detail: alert
            }
        );

        this.dispatchEvent(event);
    }

    /**
     * Resolve an existing alert.
     */
    resolveAlert(incidentId) {

        // Check if alert exists
        if (!this.alerts.has(incidentId)) {
            return false;
        }

        // Remove the alert
        this.alerts.delete(incidentId);

        // Send resolved event
        const event = new CustomEvent(
            EVENTS.ALERT_RESOLVED,
            {
                bubbles: true,
                detail: { incidentId }
            }
        );

        this.dispatchEvent(event);

        return true;
    }
}
