
import { EVENTS } from "./AlertStateModel.js";

export class IncidentWidget {

    constructor(model, container, statusContainer) {

        this.model = model;
        this.container = container;
        this.statusContainer = statusContainer;

        this.alertElements = new Map();

        // Save event handler references
        this._onAlert = this.renderAlert.bind(this);
        this._onResolved = this.removeAlert.bind(this);

        // Register listeners
        this.model.addEventListener(
            EVENTS.ALERT_TRIGGERED,
            this._onAlert
        );

        this.model.addEventListener(
            EVENTS.ALERT_RESOLVED,
            this._onResolved
        );
    }

    renderAlert(event) {

        const alert = event.detail;

        const card = document.createElement("div");
        card.className = "alert-card";

        const message = document.createElement("p");

        // Prevent XSS
        message.textContent = alert.message;

        const button = document.createElement("button");
        button.textContent = "Acknowledge / Dismiss";
        button.type = "button";

        button.addEventListener("click", () => {
            this.model.resolveAlert(alert.incidentId);
        }, { once: true });

        card.appendChild(message);
        card.appendChild(button);

        this.container.appendChild(card);

        this.alertElements.set(alert.incidentId, card);

        this.statusContainer.textContent =
            "Critical alert: " + alert.message;

        this.statusContainer.setAttribute("role", "alert");
    }

    removeAlert(event) {

        const incidentId = event.detail.incidentId;

        const card = this.alertElements.get(incidentId);

        if (card) {
            card.remove();
            this.alertElements.delete(incidentId);
        }

        this.statusContainer.textContent =
            "Alert " + incidentId + " has been resolved.";

        this.statusContainer.setAttribute("role", "status");
    }

    destroy() {

        this.model.removeEventListener(
            EVENTS.ALERT_TRIGGERED,
            this._onAlert
        );

        this.model.removeEventListener(
            EVENTS.ALERT_RESOLVED,
            this._onResolved
        );

        for (const card of this.alertElements.values()) {
            card.remove();
        }

        this.alertElements.clear();

        this.model = null;
        this.container = null;
        this.statusContainer = null;
        this._onAlert = null;
        this._onResolved = null;
        this.alertElements = null;
    }
}
