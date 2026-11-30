import React, {useEffect, useState} from "react";

export default function EventEditor({ eventId, onBack }) {

  const [event, setEvent] = React.useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = React.useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/api/event/${eventId}`)
      .then((res) => res.json())
      .then((data) => {
        setEvent(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load event");
      });
  }, []);

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <button type="button" onClick={onBack}>See All Events</button>

      <h2>Edit event</h2>
      <p>Selected event: {eventId}</p>

      <form onSubmit={(e) => {
        e.preventDefault()
        
      }}>
        <label for="title">Title</label>
        <input id="title" type="text" value={event.title} />
        <label for="description">Description</label>
        <input id="description" type="text" value={event.description} />
        <label for="location">Location</label>
        <input id="location" type="text" value={event.location} />
        <label for="whoBy">Who is running the event?</label>
        <input id="whoBy" type="text" value={event.whoBy} />
        <button type="submit">Save</button>
      </form>
    </section>
  )
}