const btnjs = document.querySelector(".btnjs")
const input = document.querySelector(".input")
const name = document.querySelector(".name")
const next = document.querySelector(".next")
const right = document.querySelector(".right")
const left = document.querySelector(".left")

btnjs.addEventListener("click", () => {
    name.textContent = input.value
    input.value = ""
})

next.addEventListener("click", () => {
    next.classList.add("enable")
})
next.addEventListener("click", () => {
    next.style = `
    flex-direction: column-reverse;
    `
})

right.addEventListener("click", () => {
    right.style = `
    background-color: aqua;
    color: black; 
    `
})

left.addEventListener("click", () => {
    left.style = `
    background-color: aqua;
    color: black; 
    `
})


right.addEventListener("click", () => {
    right.classList.add("enable")
})
left.addEventListener("click", () => {
    left.classList.add("enable")
})
right.addEventListener("click", () => {
    classList.remove("")
})

left.addEventListener("click", () => {
    left.style = `
    background-color: aqua;
    color: black; 
    `
})


