import { showAlert } from "./scripts/alert.js"
import { validateform } from "./scripts/validation.js"
import { displayList } from "./scripts/view.js"
import { ResetForm } from "./scripts/view.js"
import { addItem } from "./scripts/storage.js"
import { LoadList } from "./scripts/storage.js"

const form = document.querySelector('#burgerForm')
const burgerName = document.querySelector('#burgerName')
const burgerPrice = document.querySelector('#burgerPrice')
const burgerListElement = document.querySelector('#burgerList')

// tableau qui va contenir tous les éléments 
const burgerList = LoadList("BurgersListLocalStorage") || []

//fonction de creation du burger
function addburger(list, container) {
    const newBurger = {
        id: Date.now(), //nombre de millisecondes écoulées depuis le 1er Janvier 1970 (date de référence en informatique)
        name: burgerName.value.trim(),
        price: Number(burgerPrice.value)
    }
    if (!validateform(newBurger)) {
        return
    }
    showAlert(`Burger ${burgerName.value.trim().toUpperCase()} ajouté avec success !`, "alert-success")
    list.push(newBurger)//ajout d'un nouvel élément
    addItem("BurgersListLocalStorage", list)
    displayList(list, container)
    ResetForm(burgerName, burgerPrice)
}

// fonction de manipulation du formulaire
function handleform(evt) {
    evt.preventDefault()//empecher le rafraichissement de la page après la soumission du formulaire 
    addburger(burgerList, burgerListElement)
}

form.addEventListener('submit', handleform)
displayList(list, burgerListElement)