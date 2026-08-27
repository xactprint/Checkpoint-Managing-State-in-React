// On importe useState pour gérer les champs du formulaire.
import { useState } from "react";

// On importe notre custom hook.
import useTasks from "../context/useTasks";


// Composant responsable de l'ajout et de la modification des tâches.
function TaskForm({ taskToEdit, onFinishEdit }) {

    // On récupère les fonctions du Context.
    const { addTask, updateTask } = useTasks();


    // On initialise le champ name.
    const [name, setName] = useState(
        taskToEdit ? taskToEdit.name : ""
    );


    // On initialise le champ description.
    const [description, setDescription] = useState(
        taskToEdit ? taskToEdit.description : ""
    );


    // État contenant les éventuels messages d'erreur.
    const [error, setError] = useState("");


    // Cette fonction est exécutée lorsque le formulaire est soumis.
    function handleSubmit(event) {

        // Empêche le rechargement de la page.
        event.preventDefault();


        // On supprime les espaces inutiles du nom.
        const cleanName = name.trim();


        // On supprime les espaces inutiles de la description.
        const cleanDescription = description.trim();


        // On vérifie que le nom et la description sont remplis.
        if (!cleanName || !cleanDescription) {

            // On affiche un message d'erreur.
            setError("Le nom et la description sont obligatoires.");

            // On arrête l'exécution de la fonction.
            return;
        }


        // On supprime l'ancien message d'erreur.
        setError("");


        // Si taskToEdit existe, nous sommes en mode modification.
        if (taskToEdit) {

            // On crée une nouvelle tâche à partir de l'ancienne.
            const updatedTask = {

                // On conserve l'identifiant existant.
                id: taskToEdit.id,

                // On utilise le nouveau nom.
                name: cleanName,

                // On utilise la nouvelle description.
                description: cleanDescription,

                // On conserve le statut completed.
                completed: taskToEdit.completed
            };


            // On envoie la tâche modifiée au Context.
            updateTask(updatedTask);


            // On indique au composant parent que la modification est terminée.
            onFinishEdit();

        } else {

            // Sinon, nous sommes en mode création.
            const newTask = {

                // Date actuelle utilisée comme identifiant simple.
                id: Date.now(),

                // Nom de la nouvelle tâche.
                name: cleanName,

                // Description de la nouvelle tâche.
                description: cleanDescription,

                // Une nouvelle tâche n'est pas terminée.
                completed: false
            };


            // On ajoute la tâche.
            addTask(newTask);


            // On vide les champs du formulaire.
            setName("");
            setDescription("");
        }
    }


    // Interface du formulaire.
    return (
        <form className="task-form" onSubmit={handleSubmit}>

            {/* Titre différent selon le mode. */}
            <h2>
                {taskToEdit ? "Modifier la tâche" : "Ajouter une tâche"}
            </h2>


            {/* Champ du nom. */}
            <input
                type="text"
                placeholder="Nom de la tâche"
                value={name}
                onChange={(event) => setName(event.target.value)}
            />


            {/* Champ de description. */}
            <textarea
                placeholder="Description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
            />


            {/* Affichage du message d'erreur. */}
            {error && (
                <p className="error">
                    {error}
                </p>
            )}


            {/* Bouton de validation. */}
            <button type="submit">
                {taskToEdit ? "Modifier" : "Ajouter"}
            </button>


            {/* Bouton permettant d'annuler la modification. */}
            {taskToEdit && (
                <button
                    type="button"
                    onClick={onFinishEdit}
                >
                    Annuler
                </button>
            )}

        </form>
    );
}


// On exporte le composant.
export default TaskForm;