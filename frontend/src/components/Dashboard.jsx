import { useState, useEffect } from 'react';
import { userAPI, requestAPI } from '../services/api';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) window.location.href = '/login';

    const fetchData = async () => {
      try {
        const userRes = await userAPI.getMe();
        setUser(userRes.data);
        const reqRes = await requestAPI.getMy();
        setRequests(reqRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      {user && <p className="text-lg mb-4">Welcome, {user.name}!</p>}
      <h2 className="text-2xl font-semibold mb-4">Your Requests</h2>
      <a href="/request" className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">Create New Request</a>
      <ul className="space-y-2">
        {requests.map(req => (
          <li key={req._id} className="p-4 border border-gray-200 rounded">
            <strong>{req.wasteType}</strong> - Status: {req.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;