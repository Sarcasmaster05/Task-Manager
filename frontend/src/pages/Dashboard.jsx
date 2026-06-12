import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [user, setUser] = useState(null);

  const token = localStorage.getItem("token");

  const pageStyle = {
  maxWidth: "700px",
  margin: "50px auto",
  padding: "30px",
  borderRadius: "20px",
  background: "white",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  animation: "fadeIn 0.8s ease"
};

  const buttonStyle = {
    marginLeft: "10px",
    padding: "8px 15px",
    cursor: "pointer"
  };

  const deleteStyle = {
    marginLeft: "15px",
    padding: "5px 12px",
    cursor: "pointer"
  };

  const loadProfile = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/user/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUser(res.data.user);

    } catch (err) {

      console.log(err);

    }

  };

  const loadTasks = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTasks(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  const createTask = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/tasks",
        {
          title
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTitle("");

      loadTasks();

    } catch (err) {

      console.log(err);

    }

  };

  const deleteTask = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/tasks/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      loadTasks();

    } catch (err) {

      alert("Delete Failed");

    }

  };

  useEffect(() => {

    loadProfile();
    loadTasks();

  }, []);

  return (
    <div style={pageStyle}>

      <button
        style={{ float: "right" }}
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        Logout
      </button>

      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }}
>
  <div>
    <h1>Task Manager Dashboard</h1>
    <p>Manage your tasks efficiently</p>
  </div>
</div>

      {user && (
        <p>
          <strong>Role:</strong> {user.role}
        </p>
      )}

      <input
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        style={buttonStyle}
        onClick={createTask}
      >
        Add Task
      </button>

      <hr />

      <h3>Your Tasks</h3>

      <ul>

        {tasks.map((task) => (

          <li
            key={task._id}
            style={{
              marginBottom: "15px"
            }}
          >
            {task.title}

            <button
              style={deleteStyle}
              onClick={() => deleteTask(task._id)}
            >
              Delete
            </button>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default Dashboard;