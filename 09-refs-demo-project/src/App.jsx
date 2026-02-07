import { useState } from 'react';
import NewProject from "./components/NewProject";
import SideBar from "./components/SideBar";
import NoProjectSelected from "./components/NoProjectSelected";
import SelectedProject from './components/SelectedProject';

function App() {

  const [projectSelected, setProjectSelected] = useState({
    selectedProject: undefined,
    projects: [],
    tasks: [],
  });

  function handleAddTask(text) {

    setProjectSelected(prevState => {

      const taskId = Math.random();
      const newTaskInput = {
        text: text,
        projectId: prevState.id,
        taskId: taskId,
      }

      return {
        ...prevState,
        tasks: [...prevState.tasks, newTaskInput]
      }
    });
  }

  function handleTaskDelete(id) {
    setProjectSelected(prevState => {
      return {
        ...prevState,
        tasks: prevState.tasks.filter(
          (task) =>
            task.taskId !== id
        )
      }
    });
  }

  function handleSelecProject(id) {
    setProjectSelected(prevState => {
      return {
        ...prevState,
        selectedProject: id,
      }
    });
  }

  function handleClickStartProject() {
    setProjectSelected(prevState => {
      return {
        ...prevState,
        selectedProject: null
      }
    });
  }

  function handleAddStartProject(projectData) {

    setProjectSelected(prevState => {

      const projectId = Math.random();

      const newProjectData = {
        ...projectData,
        id: projectId
      };

      return {
        ...prevState,
        id: projectId,
        selectedProject: undefined,
        projects: [...prevState.projects, newProjectData]
      }
    });
  }

  function handleCancel() {
    setProjectSelected(prevState => {
      return {
        ...prevState,
        selectedProject: undefined
      }
    });

  }

  function handleDelete() {

    setProjectSelected(prevState => {
      return {
        ...prevState,
        selectedProject: undefined,
        projects: prevState.projects.filter(
          (project) =>
            project.id !== prevState.id
        )
      }
    });
  }

  const selectedProjectId = projectSelected.projects.find(
    project => project.id === projectSelected.selectedProject
  );

  let content = <SelectedProject
    project={selectedProjectId}
    tasks={projectSelected.tasks}
    onDelete={handleDelete}
    onAddTask={handleAddTask}
    onTaskDelete={handleTaskDelete}
  />;

  if (projectSelected.selectedProject === null) {
    content = <NewProject onAdd={handleAddStartProject} cancel={handleCancel} />;
  } else if (projectSelected.selectedProject === undefined) {
    content = <NoProjectSelected clickStartProject={handleClickStartProject} />;
  }

  return (
    <main className="h-screen my-8 flex">
      <SideBar
        clickStartProject={handleClickStartProject}
        projects={projectSelected.projects}
        onSelectProject={handleSelecProject}
      />
      {content}
    </main>
  );
}

export default App;
