export default function FolderList({ folders }) {
  return (
    <ul>
      {folders.map((f) => (
        <li key={f.id} className="p-2 border-b">{f.name}</li>
      ))}
    </ul>
  );
}
