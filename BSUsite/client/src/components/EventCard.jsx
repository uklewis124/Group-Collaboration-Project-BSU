import React from "react";
import './EventCard.css';

function EventCard({ title, description, timestamp, whoBy, location, onClick }) {
    timestamp = new Date(timestamp);

    const Card = onClick ? "button" : "div";

    return (
        <Card
          className="card"
          onClick={onClick}
          type={onClick ? "button" : undefined}
        >
            <h3>{title}</h3>
            <p>{description}</p>
            <p>{timestamp.toLocaleString("en-GB")} - {location}</p>
            <p>by {whoBy}</p>
        </Card>
    );
}

export default EventCard;
