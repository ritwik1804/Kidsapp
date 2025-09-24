import API from "../api/api";

export default function CheckboxItem({ item }) {
  const toggleCheck = async () => {
    await API.put(`/checkbox/${item.id}`, { checked: !item.checked });
    window.location.reload();
  };

  return (
    <div className="flex items-center gap-2">
      <input type="checkbox" checked={item.checked} onChange={toggleCheck} />
      <span className={item.checked ? "line-through" : ""}>{item.text}</span>
    </div>
  );
}
