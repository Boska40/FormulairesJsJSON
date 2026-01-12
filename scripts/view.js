

//focntion d'affichage
export function displayList(list, container) {
    container.innerHTML = ""

    // on crée l'élément dans le HTML
    list.forEach(burger => {
        const li = document.createElement('li')
        li.textContent = `${burger.name} -- ${burger.price.toFixed(2)} €`
        container.append(li)
    })
}

//fonction de reset 
export function ResetForm(burgerName, burgerPrice) {
    burgerName.value = ""//vider le champs après insertion des données 
    burgerPrice.value = "" //vider le champs après insertion des données 
    burgerName.focus()//recupere le curseur après insertion des données
}