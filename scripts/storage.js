export function addItem(key, list){
    const listJSON = JSON.stringify(list)
    localStorage.setItem(key, listJSON)
}

export function LoadList(key){
    return JSON.parse(localStorage.getItem(key)) 
}