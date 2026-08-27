// Ce reducer contient toute la logique permettant de modifier la liste des tâches.

// Cette fonction reçoit l'état actuel ainsi qu'une action.
// Elle doit toujours retourner un nouvel état.
function taskReducer(state, action) {

    // On examine le type de l'action reçue.
    switch (action.type) {

        // Cas où l'utilisateur veut ajouter une tâche.
        case "ADD_TASK":

            // On retourne un nouvel état.
            return [

                // On conserve toutes les tâches existantes.
                ...state,

                // On ajoute la nouvelle tâche à la fin du tableau.
                action.payload

            ];


        // Cas où l'utilisateur veut modifier une tâche.
        case "UPDATE_TASK":

            // La méthode map permet de créer un nouveau tableau.
            return state.map((task) => {

                // Si l'id de la tâche correspond à celui de la tâche modifiée...
                if (task.id === action.payload.id) {

                    // ...on remplace l'ancienne tâche par la nouvelle.
                    return action.payload;
                }

                // Sinon, on conserve la tâche actuelle.
                return task;
            });


        // Cas où l'utilisateur veut supprimer une tâche.
        case "DELETE_TASK":

            // filter crée un nouveau tableau sans la tâche supprimée.
            return state.filter((task) => {

                // On conserve toutes les tâches dont l'id est différent.
                return task.id !== action.payload;
            });


        // Cas où l'utilisateur veut changer le statut completed.
        case "TOGGLE_TASK":

            // On crée un nouveau tableau.
            return state.map((task) => {

                // On recherche la tâche concernée.
                if (task.id === action.payload) {

                    // On crée un nouvel objet sans modifier l'ancien.
                    return {

                        // On copie toutes les propriétés existantes.
                        ...task,

                        // On inverse la valeur de completed.
                        completed: !task.completed
                    };
                }

                // Les autres tâches restent inchangées.
                return task;
            });


        // Si aucune action connue n'est reçue...
        default:

            // ...on retourne simplement l'état actuel.
            return state;
    }
}


// On exporte le reducer afin de pouvoir l'utiliser ailleurs.
export default taskReducer;