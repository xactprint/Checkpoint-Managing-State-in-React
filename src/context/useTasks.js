import { useContext } from "react";
import TaskContext from "./TaskContext";

// Custom hook permettant d'accéder au Context.
function useTasks() {

    // Récupération de la valeur du Context.
    return useContext(TaskContext);
}

// Export du custom hook.
export default useTasks;