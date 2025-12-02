const addListA = document.querySelector(".add-list");
const plusButton = document.querySelector(".plus-btn");
const addButton = document.querySelector(".add-btn");
const addListInput = document.querySelector(".add-list input");
const listDiv = document.querySelector(".list");
const listBtn = document.querySelector(".list-btn");

listDiv.innerHTML = "";

let taskCounter = 0;
let sortMode = 0;


plusButton.addEventListener("click", function() {
    if (addListA.style.display === "flex") {
        addListA.style.display = "none";
        addListInput.style.display = "none";
        addListInput.value = "";
    } else {
        addListA.style.display = "flex";
        addListInput.style.display = "flex"; 
        addListInput.focus();
    }
});
addButton.addEventListener("click", function() {
    const text = addListInput.value.trim();
    if (text !== "") {
        taskCounter++; 
        const taskNumber = taskCounter;
        const newText = document.createElement("div");
        newText.className = "list-new-item";
        newText.innerHTML = '<span class="task-number">' + taskNumber + '.</span>' + 
            '<input type="text" value="' + text + '" disabled>' +
            '<button class="clear-btn2" data-task="' + text + '">x</button>';
        listDiv.appendChild(newText);
        addListInput.value = "";
    }
    addListA.style.display = "none";
    addListInput.style.display = "none";
});

listDiv.addEventListener("click", function(e) {
    if (e.target.classList.contains("clear-btn2")) {
        const taskItem = e.target.closest(".list-new-item");
        if (taskItem) {
            taskItem.remove();
        }
    }
});

listBtn.addEventListener("click", function() {
    const taskItems = listDiv.querySelectorAll(".list-new-item");
    const taskArray = Array.from(taskItems);
    if (taskArray.length === 0) return;
    sortMode = (sortMode + 1);
    listDiv.innerHTML = "";
    let sortedArray = [...taskArray];

    if (sortMode === 1) {
        sortedArray.reverse();
        listBtn.classList.add("sort-reverse");
    } else if (sortMode === 2) {
        sortedArray.sort((a, b) => {
            const textA = a.querySelector('input[type="text"]').value.toLowerCase();
            const textB = b.querySelector('input[type="text"]').value.toLowerCase();
            if (textA < textB) return -1;
            if (textA > textB) return 1;
            return 0;
        });
        listBtn.classList.remove("sort-reverse");
        
    } else if (sortMode === 3) {
        sortedArray.sort((a, b) => {
            const textA = a.querySelector('input[type="text"]').value.toLowerCase();
            const textB = b.querySelector('input[type="text"]').value.toLowerCase();
            if (textA < textB) return 1;
            if (textA > textB) return -1;
            return 0;
        });
        listBtn.classList.remove("sort-reverse");
        
    } else {
        sortedArray.sort((a, b) => {
            const numA = parseInt(a.querySelector(".task-number").textContent.replace('.', ''));
            const numB = parseInt(b.querySelector(".task-number").textContent.replace('.', ''));
            return numA - numB;
        });
        listBtn.classList.remove("sort-reverse");
    }
    sortedArray.forEach(item => {
        listDiv.appendChild(item);
    });
});