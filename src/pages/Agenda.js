import React, { useState, useEffect } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { collection, query, where, onSnapshot, addDoc, updateDoc, doc } from "firebase/firestore";
import { db, auth } from "../firebase";
import moment from "moment";

const localizer = momentLocalizer(moment);

export default function PrestataireAgenda() {
  const [events, setEvents] = useState([]);

  const user = auth.currentUser;

  useEffect(() => {
    // Inject custom global CSS styles
    const style = document.createElement("style");
    style.innerHTML = `
      /* Conteneur calendrier */
      .rbc-calendar {
        border: 1px solid #8DC63F !important;
        border-radius: 12px !important;
        box-shadow: 0 6px 15px rgba(141,198,63,0.3) !important;
        background-color: #FFF5E1 !important;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif !important;
        color: #222 !important;
        padding: 12px !important;
        max-width: 960px !important;
        margin: 20px auto !important;
      }
      .rbc-toolbar {
        margin-bottom: 15px !important;
        display: flex !important;
        justify-content: space-between !important;
        align-items: center !important;
      }
      .rbc-toolbar-label {
        font-size: 1.4rem !important;
        font-weight: 700 !important;
        color: #8DC63F !important;
      }
      .rbc-btn-group button {
        background-color: #8DC63F !important;
        border: none !important;
        color: white !important;
        padding: 8px 14px !important;
        border-radius: 30px !important;
        cursor: pointer !important;
        font-weight: 600 !important;
        transition: background-color 0.3s ease !important;
        margin: 0 5px !important;
      }
      .rbc-btn-group button:hover {
        background-color: #7ab62f !important;
      }
      .rbc-day-bg {
        background-color: #fffbe6 !important;
        border-radius: 8px !important;
        border: 1px solid #dfe8a8 !important;
      }
      .rbc-event {
        background-color: #8DC63F !important;
        color: white !important;
        border-radius: 10px !important;
        padding: 4px 8px !important;
        font-weight: 600 !important;
        font-size: 0.9rem !important;
        box-shadow: 0 2px 6px rgba(0,0,0,0.15) !important;
        cursor: pointer !important;
        transition: background-color 0.3s ease !important;
      }
      .rbc-event:hover {
        background-color: #7ab62f !important;
      }
      .rbc-overlay {
        background: white !important;
        border-radius: 12px !important;
        box-shadow: 0 10px 30px rgba(0,0,0,0.12) !important;
        padding: 10px !important;
        max-width: 300px !important;
        color: #222 !important;
        font-weight: 500 !important;
      }
      p.agenda-note {
        max-width: 960px;
        margin: 12px auto 40px auto;
        text-align: center;
        color: #555;
        font-size: 0.9rem;
        font-style: italic;
      }
      @media (max-width: 600px) {
        .rbc-calendar {
          max-width: 100% !important;
          padding: 8px !important;
        }
        .rbc-toolbar-label {
          font-size: 1.1rem !important;
        }
        .rbc-btn-group button {
          padding: 6px 10px !important;
          font-size: 0.9rem !important;
        }
        .rbc-event {
          font-size: 0.8rem !important;
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "rendezvous"), where("prestataireId", "==", user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const evs = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.clientName || "Rdv client",
          start: data.startDate.toDate(),
          end: data.endDate.toDate(),
          allDay: false,
          ...data
        };
      });
      setEvents(evs);
    });
    return () => unsubscribe();
  }, [user]);

  const handleSelectSlot = async ({ start, end }) => {
    const clientName = prompt("Nom du client ?");
    if (!clientName) return;

    await addDoc(collection(db, "rendezvous"), {
      prestataireId: user.uid,
      clientName,
      startDate: start,
      endDate: end,
      createdAt: new Date(),
    });
  };

  const handleSelectEvent = async (event) => {
    const newClientName = prompt("Modifier le nom du client", event.title);
    if (!newClientName || newClientName === event.title) return;

    const docRef = doc(db, "rendezvous", event.id);
    await updateDoc(docRef, { clientName: newClientName });
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", color: "#8DC63F", marginTop: 20, fontWeight: 700 }}>
        Mon Agenda
      </h2>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        selectable
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        style={{ height: "80vh", maxWidth: 960, margin: "20px auto" }}
        views={["week"]}
        defaultView="week"
        popup
      />
      <p className="agenda-note">
        Cliquez et glissez pour sélectionner un créneau horaire. Cliquez sur un rendez-vous pour modifier.
      </p>
    </div>
  );
}
