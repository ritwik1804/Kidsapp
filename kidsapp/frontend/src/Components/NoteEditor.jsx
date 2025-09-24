import { useContext, useState } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function NoteEditor({ refresh }) {
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState({ title: "", content: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (user.role === "parent") {
      alert("Parents cannot create notes!");
      return;
    }
    await API.post("/notes", form);
    setForm({ title: "", content: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 bg-white p-4 rounded shadow">
      <input
        type="text"
        placeholder="Title"
        value={form.title}
        className="w-full border p-2 mb-2 rounded"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        placeholder="Write your note..."
        value={form.content}
        className="w-full border p-2 mb-2 rounded"
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Save Note</button>
    </form>
  );
}
