// On importe le hook permettant d'accéder aux tâches.
import useTasks from "../context/useTasks";


// Composant représentant une seule tâche.
function TaskItem({ task, onEdit }) {

    // On récupère les fonctions nécessaires.
    const { deleteTask, toggleTask } = useTasks();


    // Fonction appelée lorsqu'on demande la suppression.
    function handleDelete() {

        // On demande confirmation à l'utilisateur.
        const confirmed = window.confirm(
            "Voulez-vous vraiment supprimer cette tâche ?"
        );


        // Si l'utilisateur confirme...
        if (confirmed) {

            // ...on supprime la tâche.
            deleteTask(task.id);
        }
    }


    // Affichage de la tâche.
    return (
        <article
            className={`task-item ${task.completed ? "completed" : ""
                }`}
        >

            {/* Zone contenant les informations de la tâche. */}
            <div className="task-content">

                {/* Nom de la tâche. */}
                <h3>
                    {task.name}
                </h3>


                {/* Description de la tâche. */}
                <p>
                    {task.description}
                </p>

            </div>


            {/* Zone contenant les boutons. */}
            <div className="task-actions">

                {/* Bouton pour changer le statut. */}
                <button
                    onClick={() => toggleTask(task.id)}
                >
                    {task.completed
                        ? "Réactiver"
                        : "Terminer"}
                </button>


                {/* Bouton pour modifier. */}
                <button
                    onClick={() => onEdit(task)}
                >
                    Modifier
                </button>


                {/* Bouton pour supprimer. */}
                <button
                    onClick={handleDelete}
                >
                    Supprimer
                </button>

            </div>

        </article>
    );
}


// On exporte le composant.
export default TaskItem;