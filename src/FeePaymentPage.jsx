
import React, {useState} from "react";
import { ethers } from "ethers";
import abi from "./FeePaymentABI.json"; // Export ABI from Remix after compiling

const contractAddress = "0xB5a716c01348bF5b616E67ee198aB17A938BA223"; // Replace with your deployed address
export default function FeePaymentPage({ onBack }) {
  const [studentId, setStudentId] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("");

  async function requestAccount() {
    await window.ethereum.request({ method: "eth_requestAccounts" });
  }

  async function payFee() {
    if (!studentId || !amount) {
      alert("Enter Student ID and amount");
      return;
    }
    if (typeof window.ethereum !== "undefined") {
      await requestAccount();
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress, abi, signer);

      try {
        setStatus("Processing transaction...");
        const tx = await contract.payFee(studentId, {
          value: ethers.parseEther(amount),
        });
        await tx.wait();
        setStatus("✅ Payment successful!");
      } catch (err) {
        console.error(err);
        setStatus("❌ Payment failed.");
      }
    }
  }

  return (
    <div style={styles.container} className="flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Blockchain Fee Payment</h1>
      <input
        type="text"
        placeholder="Student ID"
        value={studentId}
        style={styles.input}
        onChange={(e) => setStudentId(e.target.value)}
        className="border p-2 rounded mb-4 w-64"
      /><br />
      <input
        type="text"
        placeholder="Amount (ETH)"
        value={amount}
        style={styles.input}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-2 rounded mb-4 w-64"
      /><br />
      <button
        onClick={payFee}
        style={styles.button}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800"
      >
        Pay Fee
      </button><br />
      {status && <p className="mt-4">{status}</p>}
      <button onClick={onBack} style={styles.button} className="mt-6">
        Back to Dashboard
      </button>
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