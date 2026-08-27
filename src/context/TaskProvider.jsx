import { useEffect, useReducer } from "react";
import TaskContext from "./TaskContext";
import taskReducer from "../reducers/taskReducer";

// Composant Provider qui fournit les tâches à tous les composants enfants.
function TaskProvider({ children }) {

    // Récupération des tâches sauvegardées.
    const savedTasks = localStorage.getItem("tasks");

    // Conversion du JSON en tableau JavaScript.
    const initialTasks = savedTasks
        ? JSON.parse(savedTasks)
        : [];

    // Gestion de l'état avec useReducer.
    const [tasks, dispatch] = useReducer(
        taskReducer,
        initialTasks
    );

    // Sauvegarde dans localStorage lorsque tasks change.
    useEffect(() => {

        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );

    }, [tasks]);

    // Fonction pour ajouter une tâche.
    function addTask(task) {
        dispatch({
            type: "ADD_TASK",
            payload: task
        });
    }

    // Fonction pour modifier une tâche.
    function updateTask(task) {
        dispatch({
            type: "UPDATE_TASK",
            payload: task
        });
    }

    // Fonction pour supprimer une tâche.
    function deleteTask(id) {
        dispatch({
            type: "DELETE_TASK",
            payload: id
        });
    }

    // Fonction pour changer le statut d'une tâche.
    function toggleTask(id) {
        dispatch({
            type: "TOGGLE_TASK",
            payload: id
        });
    }

    // Fourniture des données aux composants enfants.
    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                updateTask,
                deleteTask,
                toggleTask
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

// Export du composant Provider.
export default TaskProvider;