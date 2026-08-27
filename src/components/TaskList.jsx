// On importe le custom hook.
import useTasks from "../context/useTasks";

// On importe le composant représentant une tâche.
import TaskItem from "./TaskItem";


// Composant responsable de l'affichage de la liste.
function TaskList({ onEdit }) {

    // On récupère les tâches depuis le Context.
    const { tasks } = useTasks();


    // Si aucune tâche n'existe...
    if (tasks.length === 0) {

        // ...on affiche un message.
        return (
            <p className="empty-message">
                Aucune tâche pour le moment.
            </p>
        );
    }


    // Affichage de la liste.
    return (
        <section className="task-list">

            {/* On parcourt toutes les tâches. */}
            {tasks.map((task) => (

                // On affiche un TaskItem pour chaque tâche.
                <TaskItem
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                />

            ))}

        </section>
    );
}


// On exporte le composant.
export default TaskList;