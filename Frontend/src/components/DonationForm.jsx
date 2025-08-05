import React, { useState } from "react";
import axios from "axios";

const DonationForm = ({ email }) => {
    const [amount, setAmount] = useState("");

    const handleDonate = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/donate", {
                email,
                amount: Number(amount)
            });
            alert("✅ Donation Updated: ₹" + res.data.donationRaised);
        } catch (err) {
            console.error(err);
            alert("❌ Donation failed");
        }
    };

    return (
        <form onSubmit={handleDonate} className="space-y-4">
            <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter donation amount"
                className="border p-2 rounded w-full"
                required
            />
            <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded"
            >
                Donate
            </button>
        </form>
    );
};

export default DonationForm;
