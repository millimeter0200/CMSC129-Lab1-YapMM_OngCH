import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ArchiveList from "./components/ArchiveList";
import "./index.css";


function App() {
   const [refreshKey, setRefreshKey] = useState(0);


  const refresh = () => {
     setRefreshKey(oldKey => oldKey + 1);
  };

  return (
    <div className="container">


      <h1 className="main-title">Academic Task Manager</h1>

      <TaskForm refresh={refresh} />

      <TaskList refreshKey={refreshKey} refresh={refresh}/>

      <ArchiveList refreshKey={refreshKey} refresh={refresh}/>

    </div>
  );
}

export default App;