import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ArchiveList from "./components/ArchiveList";
import "./App.css";

function App() {         

  const refresh = () => {
    window.location.reload();
  };

  return (
    <div className="app">

      <h1 className="title">Academic Task Manager</h1>

      <div className="form-area">
        <TaskForm refresh={refresh} />
      </div>

      <div className="lists">

        <div className="tasks">
          <h2>Tasks</h2>
          <TaskList />
        </div>

        <div className="archive">
          <h2>Archived Tasks</h2>
          <ArchiveList />
        </div>

      </div>

    </div>
  );
}



export default App;