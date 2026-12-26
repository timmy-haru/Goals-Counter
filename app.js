


let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
console.log(saveEl)
console.log(countEl)
let count = 0

function increment() {
   count += 1
    countEl.textContent = count
   console.log(count)
}

function save() {
    let previousSave = count + " - "
    saveEl.textContent += previousSave
    console.log(count)
    count -= count
    console.log(count)
    countEl.textContent = count
}



