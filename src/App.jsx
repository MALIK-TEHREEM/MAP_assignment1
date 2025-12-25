import { useState } from "react";
import "./App.css";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [regNo, setRegNo] = useState("");
  const [type, setType] = useState("Car");
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const handleParkIn = (e) => {
    e.preventDefault();

    if (!regNo.trim()) {
      setMessage("Enter registration number!");
      return;
    }

    const exists = vehicles.find(
      (v) => v.regNo.toLowerCase() === regNo.toLowerCase()
    );

    if (exists) {
      setMessage("Already parked in!");
      return;
    }

    const newVehicle = { regNo, type };
    setVehicles([...vehicles, newVehicle]);
    setRegNo("");
    setMessage("");
  };

  const handleParkOut = (reg) => {
    const vehicle = vehicles.find((v) => v.regNo === reg);

    if (vehicle) {
      const rate = vehicle.type === "Car" ? 100 : 50;
      setTotal(total + rate);
      setVehicles(vehicles.filter((v) => v.regNo !== reg));
    }
  };

  const filtered = vehicles.filter((v) =>
    v.regNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Parking Lot System</h2>
      <h3 style={{ textAlign: "center" }}>
        Total Earnings: Rs. {total}
      </h3>

      <form onSubmit={handleParkIn} style={{ marginBottom: "20px" }}>
        <div>
          <label>Registration Number: </label>
          <input
            type="text"
            value={regNo}
            onChange={(e) => setRegNo(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Vehicle Type: </label>

          <input
            type="radio"
            value="Car"
            name="type"
            checked={type === "Car"}
            onChange={(e) => setType(e.target.value)}
          />{" "}
          Car

          <input
            type="radio"
            value="Bike"
            name="type"
            checked={type === "Bike"}
            onChange={(e) => setType(e.target.value)}
            style={{ marginLeft: "10px" }}
          />{" "}
          Bike
        </div>

        <button
          type="submit"
          style={{
            marginTop: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "8px 15px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Park In
        </button>
      </form>

      {message && (
        <p style={{ color: "red", fontWeight: "bold" }}>{message}</p>
      )}

      <div style={{ marginBottom: "20px" }}>
        <label>Search Vehicle: </label>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Enter registration number"
        />
      </div>

      <h3>Parked Vehicles</h3>

      {filtered.length === 0 ? (
        <p>No vehicles parked</p>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr>
              <th>Registration No</th>
              <th>Type</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((v, index) => (
              <tr key={index}>
                <td>{v.regNo}</td>
                <td>{v.type}</td>
                <td>
                  <button
                    onClick={() => handleParkOut(v.regNo)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Park Out
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
