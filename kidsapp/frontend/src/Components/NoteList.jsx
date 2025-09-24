import { Link } from "react-router-dom";

export default function NoteList({ notes }) {
  return (
    <div className="grid grid-cols-2 gap-4 mt-6">
      {notes.map((n) => (
        <Link key={n.id} to={`/notes/${n.id}`} className="block bg-white p-4 rounded shadow">
          <h3 className="font-bold">{n.title}</h3>
          <p className="text-sm text-gray-600">{n.content.slice(0, 50)}...</p>
        </Link>
      ))}
    </div>
  );
}
