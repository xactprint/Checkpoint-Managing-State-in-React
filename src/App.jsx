// On importe useState.
import { useState } from "react";

// On importe le formulaire.
import TaskForm from "./components/TaskForm";

// On importe la liste des tâches.
import TaskList from "./components/TaskList";


// Composant principal de l'application.
function App() {

  // Cette variable contient la tâche actuellement sélectionnée pour modification.
  const [taskToEdit, setTaskToEdit] = useState(null);


  // Cette fonction est appelée lorsqu'on clique sur Modifier.
  function handleEdit(task) {

    // On place la tâche sélectionnée dans l'état.
    setTaskToEdit(task);


    // On fait défiler la page vers le haut.
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }


  // Cette fonction permet de terminer le mode édition.
  function handleFinishEdit() {

    // On remet taskToEdit à null.
    setTaskToEdit(null);
  }


  // Interface principale.
  return (
    <main className="app">

      {/* Titre de l'application. */}
      <h1>
        Ma To-Do List
      </h1>


      {/* Formulaire d'ajout ou de modification. */}
      <TaskForm
        taskToEdit={taskToEdit}
        onFinishEdit={handleFinishEdit}
      />


      {/* Liste des tâches. */}
      <TaskList
        onEdit={handleEdit}
      />

    </main>
  );
}


// On exporte App.
export default App;