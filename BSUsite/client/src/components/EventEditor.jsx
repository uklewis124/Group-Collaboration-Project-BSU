import React, {useEffect, useState} from "react";

export default function EventEditor({ eventId, onBack }) {

  const [event, setEvent] = React.useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = React.useState(null);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState("");

  useEffect(() => {
    fetch(`http://localhost:3000/api/event/${eventId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load event");
        }
        return res.json()
      })
      .then((data) => {
        setEvent(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load event");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading event...</p>;
  if (!event) return <p>{error || "Event not found"}</p>;

  // When someone types into an input
  // copy existing event, replace field they changed,
  // return updated event
  function handleChange(e) {
    setEvent({
      ...event,
      [e.target.id]: e.target.value,
    });

    setMessage("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (saving) return;

    setError(null);
    setMessage("");

    const changes = {
      title: event.title.trim(),
      description: event.description.trim(),
      location: event.location.trim(),
      whoBy: event.whoBy.trim(),
    };

    if (
      !changes.title ||
      !changes.description ||
      !changes.location ||
      !changes.whoBy
    ) {
      setError("Please do not leave any fields blank");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`/api/event/${eventId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(changes)
      })

      const updatedEvent = await response.json();

      if (!response.ok) {
        throw new Error(updatedEvent.error || "Could not save changes");
      }

      setEvent(updatedEvent);
      setMessage("Changes saved.");
    } catch (error) {
      setError(error);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <button type="button" onClick={onBack}>See All Events</button>

      <h2>Edit event</h2>
      <p>Selected event: {eventId}</p>

      {error && <p role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}

      <form onSubmit={handleSubmit}>
        <label for="title">Title</label>
        <input id="title" type="text" value={event.title} onChange={handleChange} required/>
        <label for="description">Description</label>
        <input id="description" type="text" value={event.description} onChange={handleChange} required/>
        <label for="location">Location</label>
        <input id="location" type="text" value={event.location} onChange={handleChange} required/>
        <label for="whoBy">Who is running the event?</label>
        <input id="whoBy" type="text" value={event.whoBy} onChange={handleChange} required/>
        <button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
      </form>
    </section>
  )
}