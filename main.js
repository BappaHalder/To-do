const input = document.querySelector('input');
const addBtn = document.getElementById('addBtn');
const output = document.getElementById('output');

const arr = [];

function check(inputVal, arr) {
    if (inputVal === "") {
        alert("You must write something")
        return false
    }
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].text.toLowerCase() === inputVal.toLowerCase()) {
            inputVal = ""
            alert("Already exist")
            return false
        }
    }
    return true
}

function show(arr) {
    output.innerHTML = ""
    for (let i = 0; i < arr.length; i++) {
        const list = document.createElement('div')
        output.appendChild(list)
        list.classList.add("list")

        const text = document.createElement('div')
        list.appendChild(text)
        text.classList.add("text")
        text.setAttribute("class", arr[i].completed ? 'line' : '')
        text.textContent = arr[i].text

        const btnWrap = document.createElement('div')
        list.appendChild(btnWrap)
        btnWrap.classList.add("btnWrap")

        const done = document.createElement('button')
        btnWrap.appendChild(done)
        done.classList.add("done")
        done.setAttribute("onclick", `done('${i}')`)

        const del = document.createElement('button')
        btnWrap.appendChild(del)
        del.classList.add("del")
        del.setAttribute("onclick", `del('${i}')`)
    }
}
function del(i) {
    arr.splice(i, 1)
    show(arr)
}
function done(i) {
    arr[i].completed = !arr[i].completed;
    show(arr)
}

function add() {
    const inputVal = input.value.trim();
    if (check(inputVal, arr)) {
        arr.push({
            text: inputVal,
            completed: false
        })
    }
    show(arr)
    input.value = ""
}

addBtn.addEventListener('click', add)
input.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        add();
    }
})