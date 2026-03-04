import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ArchiveList from "./components/ArchiveList";

function App() {

  const refresh = () => {
    window.location.reload();
  };

  return (
    <div>

      <h1>Academic Task Manager</h1>

      <TaskForm refresh={refresh} />

      <TaskList />

      <ArchiveList />

    </div>
  );
}

export default App;