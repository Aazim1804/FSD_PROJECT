import React, { useEffect, useState } from 'react';
import './TimeSlotPicker.css';

const formatHourLabel = (time) => {
  // time like "13:00" -> "01:00 PM"
  const [h, m] = time.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = ((h + 11) % 12) + 1;
  return `${String(hour12).padStart(2, '0')}:${String(m).padStart(2,'0')} ${ampm}`;
};

const addDays = (dateStr, n) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + n);
  const y = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${mm}-${dd}`;
};

const TimeSlotPicker = ({ isOpen, onClose, onSelect, date, location, guests = 1 }) => {
  const [grid, setGrid] = useState([]); // [{time, slots:[{date,remainingSeats,isAvailable}]}]
  const [dates, setDates] = useState([]);
  const daysToShow = 4;

  useEffect(() => {
    if (!isOpen) return;
    // compute dates array starting from selected date (or today)
    const start = date || new Date().toISOString().slice(0,10);
    const arr = [];
    for (let i=0;i<daysToShow;i++) arr.push(addDays(start, i));
    setDates(arr);

    // fetch availability for each date in parallel
    const fetchForDate = async (d) => {
      try {
        const res = await fetch(`http://localhost:5001/api/booking/availability?date=${d}&location=${encodeURIComponent(location||'')}`);
        if (!res.ok) return { date: d, slots: [] };
        const json = await res.json();
        return { date: d, slots: json.slots || [] };
      } catch (err) {
        return { date: d, slots: [] };
      }
    };

    (async () => {
      const results = await Promise.all(arr.map(d => fetchForDate(d)));
      // build grid based on times from first result or fallback
      const allTimes = results[0]?.slots?.map(s => s.time) || [];
      const rows = allTimes.map(time => ({ time, slots: [] }));
      for (const r of rows) {
        for (const res of results) {
          const s = res.slots.find(x => x.time === r.time);
          if (s) r.slots.push({ date: res.date, ...s });
          else r.slots.push({ date: res.date, time: r.time, remainingSeats: 0, isAvailable:false });
        }
      }
      setGrid(rows);
    })();
  }, [isOpen, date, location]);

  const handlePick = (slotDate, slotTime, remainingSeats) => {
    if (remainingSeats < guests) return;
    onSelect({ date: slotDate, time: slotTime });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="ts-modal-overlay">
      <div className="ts-modal">
        <div className="ts-header">
          <h3>Book Slot</h3>
          <button onClick={onClose} className="ts-close">✕</button>
        </div>
        <div className="ts-body">
          <div className="ts-left">
            <div className="ts-date-row">
              <div className="ts-time-col">Time</div>
              {dates.map(d => (
                <div key={d} className="ts-date-col">{d}</div>
              ))}
            </div>

            <div className="ts-grid">
              {grid.map(row => (
                        <div key={row.time} className="ts-row">
                          <div className="ts-time-col">{formatHourLabel(row.time)}</div>
                          {row.slots.map(s => (
                            <div key={s.date + s.time} className={`ts-slot ${s.isAvailable && s.remainingSeats>=guests ? '' : 'ts-disabled'}`} onClick={() => handlePick(s.date, s.time, s.remainingSeats)}>
                              <div className="ts-slot-top">
                                <div className="ts-slot-time">{s.time}</div>
                                <div className={`ts-slot-indicator ${s.remainingSeats<=4 ? 'low' : ''}`}>{s.remainingSeats}</div>
                              </div>
                              <div className="ts-avatar-group">
                                {s.attendees && s.attendees.map((a, idx) => (
                                  <div key={idx} className="ts-avatar" title={a.name}>{a.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                                ))}
                                {s.more > 0 && <div className="ts-more">+{s.more}</div>}
                              </div>
                              <div className="ts-slot-seats">{s.remainingSeats} seats</div>
                            </div>
                          ))}
                        </div>
                      ))}
            </div>
          </div>
          <div className="ts-right">
            <h4>Info</h4>
            <p>Choose a date and time. Slots with insufficient seats are disabled.</p>
            <p>Guests: {guests}</p>
            <div style={{marginTop:20}}>
              <button onClick={onClose} className="ts-cancel">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeSlotPicker;
