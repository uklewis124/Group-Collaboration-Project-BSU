import React, { useState, useEffect } from "react";
import EventCard from "./EventCard";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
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
      <div className="event-list">
        {events.map((e) => (
          <EventCard
            key={e._id}
            title={e.title}
            date={new Date(e.timestamp).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
            location={e.location}
          />
        ))}
      </div>
    </section>
  );
}

export default Events;