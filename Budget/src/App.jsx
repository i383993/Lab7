import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function BudgetCalculator() {
  const [income, setIncome] = useState("");
  const [rent, setRent] = useState("");
  const [food, setFood] = useState("");
  const [transport, setTransport] = useState("");
  const [others, setOthers] = useState("");
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState("");

  const handleCalculate = () => {
    // Convert input values to numbers
    const incomeVal = parseFloat(income);
    const rentVal = parseFloat(rent);
    const foodVal = parseFloat(food);
    const transportVal = parseFloat(transport);
    const othersVal = parseFloat(others);

    // Input validation
    if (
      [incomeVal, rentVal, foodVal, transportVal, othersVal].some(
        (val) => isNaN(val) || val < 0
      )
    ) {
      alert("Please enter valid positive values for all fields!");
      return;
    }

    // Balance calculation
    const totalExpenses = rentVal + foodVal + transportVal + othersVal;
    const remaining = incomeVal - totalExpenses;

    setBalance(remaining);

    if (remaining < 0) {
      setMessage("You are overspending!");
    } else {
      setMessage("Good job managing your expenses!");
    }
  };

  return (
    <div className="container mt-5 p-4" style={{ maxWidth: "500px" }}>
      <div className="card shadow-lg">
        <div className="card-body">
          <h3 className="text-center text-primary mb-4">Budget Calculator</h3>

          <div className="mb-3">
            <label className="form-label">Monthly Income (₹)</label>
            <input
              type="number"
              className="form-control"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              placeholder="Enter your income"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Rent / EMI (₹)</label>
            <input
              type="number"
              className="form-control"
              value={rent}
              onChange={(e) => setRent(e.target.value)}
              placeholder="Enter rent or EMI"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Food Expenses (₹)</label>
            <input
              type="number"
              className="form-control"
              value={food}
              onChange={(e) => setFood(e.target.value)}
              placeholder="Enter food expenses"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Transport Expenses (₹)</label>
            <input
              type="number"
              className="form-control"
              value={transport}
              onChange={(e) => setTransport(e.target.value)}
              placeholder="Enter transport expenses"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Other Expenses (₹)</label>
            <input
              type="number"
              className="form-control"
              value={others}
              onChange={(e) => setOthers(e.target.value)}
              placeholder="Enter other expenses"
            />
          </div>

          <div className="text-center">
            <button className="btn btn-dark" onClick={handleCalculate}>
              Calculate Balance
            </button>
          </div>

          {balance !== null && (
            <div className="mt-4 text-center">
              <h5
                style={{
                  color: balance < 0 ? "red" : "green",
                }}
              >
                Remaining Balance: ₹{balance.toFixed(2)}
              </h5>
              <p
                style={{
                  color: balance < 0 ? "red" : "green",
                  fontWeight: "bold",
                }}
              >
                {message}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BudgetCalculator;
