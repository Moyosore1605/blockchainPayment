import React, { useState } from "react";
import LoginPage from "./LoginPage";
import FeePaymentPage from "./FeePaymentPage";

export default function App() {
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [page, setPage] = useState("dashboard");

  const handleLogin = (userRole) => {
    setRole(userRole);
  };

  const handleLogout = () => {
    localStorage.removeItem("role");
    setRole("");
  };

  if (!role) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (page === "feePayment") {
    return <FeePaymentPage onBack={() => setPage("dashboard")} />;
  }

  return (
    <div style={styles.container} className="p-6">
      {role === "student" && (
        <>
          <h1 className="text-2xl font-bold">Student Dashboard</h1>
          <p className="mb-4">Welcome! You can pay your fees and view history.</p>
          <button
            style={styles.button}
            onClick={() => setPage("feePayment")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-800"
          >
            Go to Fee Payment
          </button>
          <button
            onClick={handleLogout}
            className="ml-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-800"
            style={styles.button}
          >
            Logout
          </button>
        </>
      )}

      {role === "admin" && (
        <>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p>Welcome Admin! You can manage fee payments.</p>
          <button
            onClick={handleLogout}
            style={styles.button}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-800"
          >
            Logout
          </button>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "100px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "10px",
    margin: "8px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  }
};
