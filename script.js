let isClicking = false
let spaceIsPressed = false

let zoom = -600
let clickStartX = 0
let clickStartY = 0
let translateXvalue = 0
let translateYvalue = 0
let rotateXvalue = -6
let rotateYvalue = 0

let totalXvalue = 0
let totalYvalue = 0

const viewpoint = document.querySelector(".viewpoint")


window.addEventListener("mousedown", (e) => {
    isClicking = true
    clickStartX = e.clientX
    clickStartY = e.clientY
})

window.addEventListener("mousemove", (newP) => {
    if (!isClicking) return

    totalXvalue = clickStartX - newP.clientX
    totalYvalue = clickStartY - newP.clientY

    clickStartX = newP.clientX
    clickStartY = newP.clientY

    if(spaceIsPressed){
        translateXvalue -= totalXvalue
        translateYvalue -= totalYvalue
    }
    else{
        rotateXvalue += totalYvalue/8
        rotateYvalue -= totalXvalue/8
    }

    updateTransform()
})

window.addEventListener("mouseup", () => {
    return isClicking = false
})

window.addEventListener("keydown", (e) => {
    if (e.key == " ") {
        spaceIsPressed = true
    }
})

window.addEventListener("keyup", (e) => {
    if (e.key == " ") {
        spaceIsPressed = false
    }
})

window.addEventListener("wheel", (e) => {
    zoom -= e.deltaY

    updateTransform()

    console.log(viewpoint.style)
})

function updateTransform() {
    viewpoint.style.transform = `translate3d(${translateXvalue}px, ${translateYvalue}px, ${zoom}px) 
    rotateX(${rotateXvalue}deg)rotateY(${rotateYvalue}deg)`
}