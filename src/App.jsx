import React from "react";
import "./App.css";

// 🔹 Sample Data
const guestsData = [
  { id: 1, name: "Alice Johnson", isAttending: true, hasResponded: true },
  { id: 2, name: "Bob Smith", isAttending: false, hasResponded: true },
  { id: 3, name: "Charlie Davis", isAttending: true, hasResponded: false },
  { id: 4, name: "Diana White", isAttending: false, hasResponded: false },
  { id: 5, name: "Ethan Brown", isAttending: true, hasResponded: true },
  { id: 6, name: "Fiona Green", isAttending: false, hasResponded: true },
  { id: 7, name: "George Hall", isAttending: true, hasResponded: false },
  { id: 8, name: "Hannah Wilson", isAttending: false, hasResponded: false },
  { id: 9, name: "Ian King", isAttending: false, hasResponded: false },
  { id: 10, name: "Julia Lee", isAttending: true, hasResponded: true },
];

// 🔹 Guest Item Component (uses Ternary Conditional)
const GuestItem = ({ guest }) => {
  return (
    <div className="guest-item">
      <p className="guest-name">{guest.name}</p>
      <span
        className={`status-tag ${
          guest.hasResponded ? "confirmed" : "awaiting"
        }`}
      >
        {guest.hasResponded ? "RSVP Confirmed" : "Awaiting Response"}
      </span>
    </div>
  );
};

// 🔹 Guest List Component (renders a list or fallback message)
const GuestList = ({ guests, title }) => {
  return (
    <div className="guest-list">
      <h2>{title}</h2>
      {guests.length > 0 ? (
        guests.map((guest) => <GuestItem key={guest.id} guest={guest} />)
      ) : (
        <p className="empty-msg">No RSVPs yet!</p>
      )}
    </div>
  );
};

// 🔹 Main App Component (Parent)
const App = () => {
  const attendingGuests = guestsData.filter((g) => g.isAttending);
  const notAttendingGuests = guestsData.filter((g) => !g.isAttending);
  const nonResponders = guestsData.filter((g) => !g.hasResponded);

  return (
    <div className="app-container">
      <h1>🎉 Event RSVP Tracker</h1>

      {/* Summary (shown only if at least 1 guest is attending) */}
      {attendingGuests.length > 0 && (
        <p className="summary">
          ✅ {attendingGuests.length} guest
          {attendingGuests.length > 1 ? "s are" : " is"} coming!
        </p>
      )}

      {/* Attending Guests List */}
      <GuestList title="Attending Guests" guests={attendingGuests} />

      {/* Not Attending Guests List */}
      <GuestList title="Not Attending" guests={notAttendingGuests} />

      {/* Conditionally render Non-Responders list if more than 5 */}
      {nonResponders.length > 5 && (
        <GuestList title="Non-Responders" guests={nonResponders} />
      )}
    </div>
  );
};

export default App;
