import React, { useState, useEffect } from "react";
import EventCard from "./EventCard.jsx";

function Admin({ onSelectEvent, onCreateEvent }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
        console.log(events);
      })
      .catch(() => {
        setError("Could not load events");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h2>All events</h2>
      <button type="button" onClick={onCreateEvent}>Create event</button>
      <div className="event-list">
        {events.map((e) => (
          <EventCard
            key={e._id}
            title={e.title}
            timestamp={e.timestamp}
            location={e.location}
            description={e.description}
            whoBy={e.whoBy}
            onClick={() => onSelectEvent(e._id)}
          />
        ))}
      </div>
    </section>
  );
}

export default Admin;