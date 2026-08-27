import { createContext } from "react";

// Création du Context.
// La valeur initiale est null car elle sera fournie par TaskProvider.
const TaskContext = createContext(null);

// Export du Context.
export default TaskContext;