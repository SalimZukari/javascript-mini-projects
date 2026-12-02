// DOM = Document Object Model
let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
}

// Save the current count to the list of entries and start counting from 0 again
function save() {
    saveEl.textContent += count + " - "
    count = 0
    countEl.textContent = count
}
