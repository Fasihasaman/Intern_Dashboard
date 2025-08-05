import React, { useEffect, useState } from "react";
import axios from "axios";
import DonationForm from "./DonationForm";

const Dashboard = () => {
    const userEmail = localStorage.getItem("email");
    const [intern, setIntern] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        axios.get("http://localhost:5000/api/dashboard", {
            headers: {
                Authorization: token
            }
        })
            .then(res => setIntern(res.data))
            .catch(err => console.error(err));
    }, []);

    if (!intern) return <div>Loading...</div>;

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-2">Intern Dashboard</h2>
            <p><strong>Name:</strong> {intern.name}</p>
            <p><strong>Referral Code:</strong> {intern.referralCode}</p>
            <p><strong>Total Donations Raised:</strong> ₹{intern.donationsRaised}</p>

            <div className="mt-4">
                <h3 className="font-semibold">Rewards/Unlockables</h3>
                <ul className="list-disc ml-6">
                    <li>T-shirt after ₹1000</li>
                    <li>Goodies Pack after ₹2500</li>
                    <li>Certificate after ₹3000</li>
                </ul>
            </div>
            <div className="p-4">
                <h2 className="text-xl font-bold mb-4">Welcome to Dashboard</h2>
                <DonationForm email={userEmail} />
            </div>
        </div>
    );
};

export default Dashboard;
