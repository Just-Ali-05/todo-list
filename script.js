const addListA = document.querySelector(".add-list");
const addButton = document.querySelector("#add-btn");
const addListInput = document.querySelector(".add-list input");
const listDiv = document.querySelector(".list");
const listBtn = document.querySelector(".list-btn");

listDiv.innerHTML = "";

let taskCounter = 0;
let sortMode = 0;


addButton.addEventListener("click", function() {
    if (addListA.style.display === "flex") {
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
    } else {
        addListA.style.display = "flex";
        addListInput.style.display = "flex"; 
    }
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
    sortMode = (sortMode + 1) % 4;
    console.log(sortMode)
    listDiv.innerHTML = "";
    if (sortMode === 1) {
        const reversedArray = []; 
        for (let i = taskArray.length - 1; i >= 0; i--) {
            reversedArray.push(taskArray[i])
        }
        reversedArray.forEach(item => {
            listDiv.appendChild(item);
        });
        
        } else if (sortMode === 2) {
            taskArray.sort((a, b) => {
            const textA = a.querySelector('input').value.toLowerCase().replace(/\s/g, '');
            const textB = b.querySelector('input').value.toLowerCase().replace(/\s/g, '');
            if (textA < textB) {
                return -1;
            }
            if (textA > textB) {
                return 1;
            }
            return 0;
        });
        taskArray.forEach(item => {
            listDiv.appendChild(item);
        });

        } else if (sortMode === 3) {
            taskArray.sort((a, b) => {
            const textA = a.querySelector('input').value.toLowerCase().replace(/\s/g, '');
            const textB = b.querySelector('input').value.toLowerCase().replace(/\s/g, '');
            if (textA < textB) {
                return 1;
            }
            if (textA > textB) {
                return -1;
            }
            return 0;
        });
        taskArray.forEach(item => {
            listDiv.appendChild(item);
        });

        } else if (sortMode === 0) {
        taskArray.sort((a, b) => {
        const numA = parseInt(a.querySelector('.task-number').textContent);
        const numB = parseInt(b.querySelector('.task-number').textContent);
        return numA - numB;
        });
        taskArray.forEach(item => {
            listDiv.appendChild(item);
        });
    }
});