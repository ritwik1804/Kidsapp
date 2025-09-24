import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import CheckboxItem from "../Components/CheckboxItem";

export default function NoteDetail() {
  const { id } = useParams();
  const [note, setNote] = useState(null);

  useEffect(() => {
    API.get(`/notes/${id}`).then((res) => setNote(res.data));
  }, [id]);

  if (!note) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{note.title}</h1>
      <p className="mt-2">{note.content}</p>
      <h3 className="mt-4 font-bold">Checklist</h3>
      {note.checkboxes?.map((c) => (
        <CheckboxItem key={c.id} item={c} />
      ))}
    </div>
  );
}
