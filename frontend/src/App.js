import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [time, setTime] = useState("");
  const [buses, setBuses] = useState([]);

  const handleSearch = async () => {
  if (!source || !destination) {
    alert("Please enter source and destination");
    return;
  }

  const res = await fetch("http://localhost:5000/api/search-buses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      source,
      destination,
      time: time.trim() === "" ? null : time
    })
  });

  const data = await res.json();
  setBuses(data);
};


  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🚌 BusBee - Find Your Bus</h2>

      <div className="card p-4 shadow">
        <div className="mb-3">
          <label className="form-label">Where are you now? (Source Stop)</label>
          <input 
            type="text"
            className="form-control"
            placeholder="Enter source stop"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Where would you like to go? (Destination Stop)</label>
          <input 
            type="text"
            className="form-control"
            placeholder="Enter destination stop"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">At what time?</label>
          <input 
            type="time"
            className="form-control"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        <button className="btn btn-primary w-100" onClick={handleSearch}>
          Search Buses
        </button>
      </div>

      <h4 className="mt-5">Available Buses:</h4>

      {buses.length === 0 ? (
        <p>No buses found yet. Search to see results.</p>
      ) : (
        <div className="mt-3">
          {buses.map((bus, index) => (
            <div key={index} className="card p-3 mb-3 border-success">
              <h5>Bus: {bus.bus_name}</h5>
              <p><strong>Bus Number:</strong> {bus.bus_number}</p>
              <p><strong>Arrival Time:</strong> {bus.source_time}</p>
              <p><strong>Departure Time:</strong> {bus.destination_time}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
