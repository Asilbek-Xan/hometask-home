import { useState } from "react";

export default function Modal({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    name: user.name,
    lastName: user.lastName,
    email: user.email,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.lastName.trim() || !form.email.trim()) {
      alert("Barcha maydonlarni to'ldiring!");
      return;
    }
    onSave({ ...user, ...form });
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-[520px] max-w-[95vw] p-8 relative">

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 text-xl transition"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">
          User Managment
        </h2>

        {/* Name & Last Name */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-red-500 mb-1">
              Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="userName"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-red-500 mb-1">
              Last Name
            </label>
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-red-500 mb-1">
            Email
          </label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="enter your email"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-blue-500 hover:bg-blue-600 active:scale-[0.99] text-white font-semibold py-3 rounded-xl transition text-sm"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
