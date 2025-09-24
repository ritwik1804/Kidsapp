import { useContext, useEffect, useState } from "react";
import API from "../api/api";
import FolderList from "../Components/FolderList";
import NoteEditor from "../Components/NoteEditor";
import NoteList from "../Components/NoteList";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);
  const [folders, setFolders] = useState([]);

  const fetchData = async () => {
    const n = await API.get("/notes");
    const f = await API.get("/folders");
    setNotes(n.data);
    setFolders(f.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="flex h-screen">
      <aside className="w-1/4 bg-gray-200 p-4">
        <h2 className="font-bold text-lg mb-2">Folders</h2>
        <FolderList folders={folders} />
        <button onClick={logout} className="mt-4 text-red-600">Logout</button>
      </aside>
      <main className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4">Welcome {user.username}!</h1>
        <NoteEditor refresh={fetchData} />
        <NoteList notes={notes} />
      </main>
    </div>
  );
}
