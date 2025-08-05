import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Leaderboard = () => {
    const [interns, setInterns] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const token = localStorage.getItem('token'); // assuming token is stored after login
                const res = await axios.get('http://localhost:5000/api/leaderboard', {
                    headers: {
                        Authorization: token,
                    },
                });
                // Sort by donations in descending order
                const sortedInterns = res.data.sort((a, b) => b.donationsRaised - a.donationsRaised);
                setInterns(sortedInterns);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching leaderboard:', error);
                setLoading(false);
            }
        };

        fetchLeaderboard();
    }, []);

    if (loading) return <p className="text-center mt-4">Loading leaderboard...</p>;

    return (
        <div className="max-w-3xl mx-auto mt-8 p-4 shadow-lg rounded-lg bg-white">
            <h2 className="text-2xl font-bold text-center mb-6">🏆 Leaderboard</h2>
            <table className="w-full table-auto border-collapse">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="px-4 py-2">Rank</th>
                        <th className="px-4 py-2">Intern Name</th>
                        <th className="px-4 py-2">Referral Code</th>
                        <th className="px-4 py-2">Donations Raised</th>
                    </tr>
                </thead>
                <tbody>
                    {interns.map((intern, index) => (
                        <tr key={intern._id}>
                            <td className="border px-4 py-2 text-center">{index + 1}</td>
                            <td className="border px-4 py-2">{intern.name}</td>
                            <td className="border px-4 py-2">{intern.referralCode}</td>
                            <td className="border px-4 py-2 text-green-600 font-semibold">₹{intern.donationsRaised}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Leaderboard;
