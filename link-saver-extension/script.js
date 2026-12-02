let myLeads = []
const inputEl = document.getElementById("input-el")
const buttonEl = document.getElementById("input-btn")
const deleteEl = document.getElementById("delete-btn")
const ulEl = document.getElementById("ul-el")
const tabEl = document.getElementById("tab-btn")
deleteEl.addEventListener("click", deleteAll)
buttonEl.addEventListener("click", Log)
tabEl.addEventListener("click", saveTab)




let leadsFromLocalStorage = JSON.parse( localStorage.getItem("myLeads") )

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}
function Log() {
    if (!inputEl.value.trim()) return
    myLeads.push(inputEl.value.trim())
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
    inputEl.value = ""
}

function saveTab() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {

        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    });
    
}

function deleteAll() {
    localStorage.clear()
    myLeads = []
    ulEl.innerHTML = ""
    render(myLeads)

}


// Build the list with DOM elements instead of innerHTML, so saved text can never inject HTML
function render(leads) {
    ulEl.innerHTML = ""
    leads.forEach((lead, i) => {
        const li = document.createElement("li")
        const link = document.createElement("a")
        link.target = "_blank"
        link.textContent = lead
        // Only real web addresses become clickable links
        if (/^https?:\/\//i.test(lead)) {
            link.href = lead
        }
        const deleteBtn = document.createElement("span")
        deleteBtn.className = "delete-btns"
        deleteBtn.style.marginLeft = "10px"
        deleteBtn.style.cursor = "pointer"
        deleteBtn.innerHTML = "&times;"
        deleteBtn.addEventListener("click", () => {
            myLeads.splice(i, 1)
            localStorage.setItem("myLeads", JSON.stringify(myLeads))
            render(myLeads)
        })
        li.append(link, deleteBtn)
        ulEl.append(li)
    })
}
