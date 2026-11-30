import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import EventCard from "./components/EventCard";
import students from "./assets/bsu-students.png";
import Events from "./components/Events";

function App() {
  const [page, setPage] = useState("home");
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data.slice(0, 3)))
      .catch(() => setEvents([]));
  }, []);

  return (
    <div>
      <Header setPage={setPage} />

      <main>
        {page === "home" && (
          <>
            <div className="intro">
              <section className="welcome">
                <h2>Hey there!</h2>
                <p>Find your people, join in and make it yours.</p>
              </section>

              <img
                src={students}
                alt="Students' Union representatives welcoming students"
              />
            </div>
            <div className="more-events">
              <p>Want to see everything that's on?</p>
              <button onClick={() => setPage("events")}>See all Events</button>
            </div>
            <h2>Coming up</h2>
            <div className="event-list">
            {events.map((e) => (
  <EventCard
    key={e._id}
    title={e.title}

    date={new Date(e.timestamp).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
    location={e.location}
  />
))} </div>
          </>
        )}

        {page === "events" && <Events />
        }
      </main>
    </div>
  );
}

export default App;