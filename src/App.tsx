import { useState } from "react";

// Define the Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): string;
}

// Implement the Car class
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): string {
    return "Car engine started";
  }
}

function App() {
  const [message, setMessage] = useState("");
  const myCar = new Car("Toyota", "Corolla", 2022);

  const handleStart = () => {
    const result = myCar.start();
    setMessage(result);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>My Car: {myCar.year} {myCar.make} {myCar.model}</h1>
      <button 
        onClick={handleStart} 
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
      >
        Start Car
      </button>
      <p style={{ marginTop: "20px", fontSize: "18px" }}>{message}</p>
    </div>
  );
}

export default App;


