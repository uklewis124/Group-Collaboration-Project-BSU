import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import EventCard from "./components/EventCard";
import students from "./assets/bsu-students.png";
import Events from "./components/Events";
import Admin from "./components/Admin";
import EventEditor from "./components/EventEditor.jsx";

function App() {
  const [page, setPage] = useState("home");
  const [currentEventId, setCurrentEventId] = useState(null);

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
              <EventCard title="Freshers Fair" date="24 Nov" location="Main Hall" />
              <EventCard title="Society Social" date="1 Dec" location="Student Hall" />
              <EventCard title="Open Mic Night" date="5th Dec" location="SU bar" />
            </div>
          </>
        )}

        {page === "events" && <Events />
        }

        {page === "admin" && currentEventId === null && (
          <Admin onSelectEvent={setCurrentEventId} onCreateEvent={() => setPage("create-event")} />
        )}

        {page === "admin" && currentEventId !== null && (
          <EventEditor
            eventId={currentEventId}
            onBack={() => {setCurrentEventId(null)}}
          />
        )}

        {page === "create-event" && (
          <EventEditor
            onBack={() => setPage("admin")}
          />
        )}
      </main>
    </div>
  );
}

export default App;