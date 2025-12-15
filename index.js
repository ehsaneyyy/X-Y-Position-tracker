const left=document.getElementById("left")
const X=document.getElementById("X")
const right=document.getElementById("right")
const Y=document.getElementById("Y")

document.addEventListener("mousemove", (e) => {
    const XPos=e.clientX
    const YPos=e.clientY

    X.textContent=XPos
    Y.textContent=YPos
})

