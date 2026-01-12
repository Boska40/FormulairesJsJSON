const burger = [
    { name: "Classic", price: 15.2 },
    { name: "Royal", price: 10 }
]

// JSON: JavaScript Objet Notation

//sérialiser un objet ou une valeur JavaScript en une chaîne de caractères au format JSON
const burgerJSON = JSON.stringify(burger) 

//sert à convertir une chaîne de caractères (string) formatée en JSON en un objet JavaScript
const burgerParsed = JSON.parse(burgerJSON)

/** enregistrer des données dans le navigateur de l'utilisateur, 
 * sous forme de paires clé/valeur, pour qu'elles persistent même après la fermeture et la réouverture du navigateur */
localStorage.setItem("ListBurger", burgerJSON) // clé - valeur


//récupérer la valeur associée à une clé spécifique dans le stockage local du navigateur
const storageBurgerJson = localStorage.getItem("ListBurger") // afficher les données 
console.log("storageBurgerJson", storageBurgerJson)

const storageBurgers = JSON.parse(storageBurgerJson)
console.log("storageBurgers", storageBurgers)


burger.push({ name: "Ckicken", price: 11 })
localStorage.setItem("ListBurger", JSON.stringify(burger))
