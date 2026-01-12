const alertMessage = document.querySelector('.alert')
const btnValidation = document.querySelector('#burgerForm').querySelector('.btnValidation')

// fonction de désactivation du bouton 
function disableButton(btn) {
    btn.disabled = true
    btn.style.opacity = .8
    btn.style.background = "gray"
    btn.style.cursor = "not-allowed"
}
// fonction d'activation du bouton 
function enableBtn(btn) {
    btn.disabled = false
    btn.style.opacity = 1
    btn.style.background = "peru"
    btn.style.cursor = "pointer"
}



// fonction d'affichage de l'alerte
export function showAlert(messageAlerte, typeAlerte) {
    disableButton(btnValidation)
    alertMessage.innerText = messageAlerte
    alertMessage.classList.add('alert-active', typeAlerte)
    alertMessage.addEventListener('animationend', () => {
        alertMessage.classList.remove("alert-active", "alert-success", "alert-error", "alert-info")
        enableBtn(btnValidation)
    }, { once: true }) //once: true signifie que l'événement se produit une seule fois
}