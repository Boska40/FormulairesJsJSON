import { showAlert } from "./alert.js"

const errorMessage = document.querySelector('.errorMessage')

 //fonction de validation du formulaire
export function validateform(item) {
    errorMessage.innerHTML = ""
    item.name = item.name.trim() //enlève les espaces
    if (item.name.length < 3) {
        // errorMessage.textContent = "Le nom doit avoir au moins 3 caractères"
        showAlert("Le nom doit avoir au moins 3 caractères", "alert-error")
        return false
    }
    if (isNaN(item.price) || item.price <= 0) {
        // errorMessage.textContent = "Le prix doit être un nombre et supérieur à 0"
        showAlert("Le prix doit être un nombre et supérieur à 0", "alert-error")
        return false
    }

    return true

}
