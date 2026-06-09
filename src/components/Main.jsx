import { useState } from "react";
import Modal from "./Modal";

const initialUsers = [
  { id: 0, name: "Ali",    lastName: "Valiyev",   email: "ali@example.com"    },
  { id: 1, name: "Vali",   lastName: "Karimov",   email: "vali@example.com"   },
  { id: 2, name: "Hasan",  lastName: "Rahimov",   email: "hasan@example.com"  },
  { id: 3, name: "Husan",  lastName: "Toshmatov", email: "husan@example.com"  },
  { id: 4, name: "Dilshod",lastName: "Qodirov",   email: "dilshod@example.com"},
];

export default function Main() {
  const [users, setUsers]     = useState(initialUsers);
  const [nextId, setNextId]   = useState(5);
  const [form, setForm]       = useState({ name: "", lastName: "", email: "" });
  const [editUser, setEditUser] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.lastName.trim() || !form.email.trim()) {
      alert("Barcha maydonlarni to'ldiring!");
      return;
    }
    setUsers([...users, { id: nextId, ...form }]);
    setNextId(nextId + 1);
    setForm({ name: "", lastName: "", email: "" });
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleSave = (updated) => {
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
    setEditUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">

        {/* ── Form card ── */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6 shadow-sm">
          <h1 className="text-2xl font-semibold text-center text-gray-800 mb-6">
            User Managment
          </h1>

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
          <div className="mb-5">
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
            onClick={handleSubmit}
            className="w-full bg-blue-500 hover:bg-blue-600 active:scale-[0.99] text-white font-semibold py-3 rounded-xl transition text-sm"
          >
            Submit
          </button>
        </div>

        {/* ── Table ── */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-5 py-3 text-left font-semibold text-gray-600">T/R</th>
                <th className="px-5 py-3 text-left font-semibold text-gray-600">NAME</th>
                <th className="px-5 py-3 text-left font-semibold text-gray-600">LAST NAME</th>
                <th className="px-5 py-3 text-left font-semibold text-gray-600">EMAIL</th>
                <th className="px-5 py-3 text-left font-semibold text-gray-600">UPDATE</th>
                <th className="px-5 py-3 text-left font-semibold text-gray-600">DELETE</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-100 last:border-none hover:bg-gray-50 transition"
                >
                  <td className="px-5 py-3 text-gray-700">{index}</td>
                  <td className="px-5 py-3 text-gray-700">{user.name}</td>
                  <td className="px-5 py-3 text-gray-700">{user.lastName}</td>
                  <td className="px-5 py-3 text-gray-700">{user.email}</td>
                  <td className="px-5 py-3">
                    <button
                      onClick={() => setEditUser(user)}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-lg text-xs font-semibold transition"
                    >
                      Update
                    </button>
                  </td>
                  <td className="px-5 py-3">
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg text-xs font-semibold transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-gray-400">
                    Hech qanday foydalanuvchi yo'q
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editUser && (
        <Modal
          user={editUser}
          onClose={() => setEditUser(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
