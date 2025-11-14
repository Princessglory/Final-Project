import { useState } from 'react';
import { requestAPI } from '../services/api';

const RequestForm = () => {
  const [form, setForm] = useState({
    wasteType: '',
    quantity: '',
    description: '',
    address: '',
    location: { coordinates: [0, 0] } // simple, assume lng lat
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await requestAPI.create(form);
      alert('Request created');
      // redirect to dashboard
      window.location.href = '/dashboard';
    } catch (err) {
      alert('Failed to create request');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Create Waste Pickup Request</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          value={form.wasteType}
          onChange={(e) => setForm({ ...form, wasteType: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded"
          required
        >
          <option value="">Select Waste Type</option>
          <option value="electronics">Electronics</option>
          <option value="batteries">Batteries</option>
          <option value="other">Other</option>
        </select>
        <input
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded"
        />
        <input
          type="text"
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <button type="submit" className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600">Submit Request</button>
      </form>
    </div>
  );
};

export default RequestForm;