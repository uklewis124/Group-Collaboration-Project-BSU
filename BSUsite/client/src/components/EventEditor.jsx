import React, {useEffect, useState} from "react";

export default function EventEditor({ eventId, onBack }) {

  const [event, setEvent] = React.useState(eventId ? null : {
    title: "",
    description: "",
    timestamp: "",
    location: "",
    whoBy: "",
  });
  const [loading, setLoading] = useState(Boolean(eventId));
  const [error, setError] = React.useState(null);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState("");

  useEffect(() => {
    if (!eventId) return;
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
  }, [eventId]);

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

    if (!event.id) {
      const date = new Date(event.timestamp);

      if (Number.isNaN(date.getTime())) {
        setError("Please enter a valid date or time.");
        return;
      }

      changes.timestamp = date.toISOString();
    }

    setSaving(true);

    try {
      const response = await fetch(
        eventId ? `/api/event/${eventId}` : "/api/event",
        {
          method: eventId ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(changes),
        }
      );

      const updatedEvent = await response.json();

      if (!response.ok) {
        throw new Error(updatedEvent.error || "Could not save changes");
      }

      if (eventId) {
        setEvent(updatedEvent);
        setMessage("Changes saved.");
      } else {
        onBack();
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (saving) return;

    const confirmed = window.confirm(
      `Delete "${event.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setError(null);
    setMessage("");
    setSaving(true);

    try {
      const response = await fetch(`/api/event/${eventId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Could not delete event");
      }

      onBack();
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <button type="button" onClick={onBack} disabled={saving}>See All Events</button>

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
        {!eventId && (
          <div>
            <label for="timestamp">Date and time</label>
            <input
              id="timestamp"
              type="datetime-local"
              value={event.timestamp}
              onChange={handleChange}
              required
            />
          </div>
        )}
        <button type="submit" disabled={saving}>
          {saving ? "Please wait..." : eventId ? "Save" : "Create event"}
        </button>
        {eventId && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={saving}
          >
            Delete event
          </button>
        )}
      </form>
    </section>
  )
}