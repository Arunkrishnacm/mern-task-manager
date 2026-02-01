import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      alert("No token found. Login again.");
      return;
    }

    axios
      .get("http://localhost:5000/api/tasks", {
        headers: { authorization: token },
      })
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  }, []);

  const addTask = async () => {
    await axios.post(
      "http://localhost:5000/api/tasks",
      { title },
      { headers: { authorization: token } }
    );

    window.location.reload();
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <input
        placeholder="New Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <hr />

      {tasks.map((t) => (
        <div key={t._id}>{t.title}</div>
      ))}
    </div>
  );
}
