import React from "react";
import './EventCard.css';

function EventCard({ title, description, timestamp, whoBy, location }) {
    timestamp = new Date(timestamp);
    return (
        <div className="card">
            <h3>{title}</h3>
            <p>{description}</p>
            <p>{timestamp.toLocaleString("en-GB")} - {location}</p>
            <p>by {whoBy}</p>
        </div>
    );
}

export default EventCard;