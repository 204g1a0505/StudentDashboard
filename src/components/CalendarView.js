import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const CalendarView = () => {
  const [studentSchedule] = useState([
    { date: "2024-03-10", subject: "Math" },
    { date: "2024-03-15", subject: "Physics" },
    { date: "2024-03-20", subject: "Chemistry" }
  ]);

  const formatDate = (date) =>
    date.getFullYear() +
    "-" +
    String(date.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(date.getDate()).padStart(2, "0");

  return (
    <div>
      <h3>Next Class Schedule</h3>
      <ul>
        {studentSchedule.map((schedule, index) => (
          <li key={index}>
            {schedule.subject} on {schedule.date}
          </li>
        ))}
      </ul>

      <Calendar
        activeStartDate={new Date(2024, 2, 1)}
        tileContent={({ date, view }) => {
          if (view === "month") {
            const formattedDate = formatDate(date);
            const event = studentSchedule.find((e) => e.date === formattedDate);
            return event ? (
              <div
                style={{
                  color: "blue",
                  fontWeight: "bold",
                  fontSize: "12px",
                  textAlign: "center",
                  marginTop: "5px"
                }}
              >
                {event.subject}
              </div>
            ) : null;
          }
        }}
      />
    </div>
  );
};

export default CalendarView;
