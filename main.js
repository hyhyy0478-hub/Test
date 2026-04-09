
let count = 0
let text = document.getElementsByTagName("h1")[0]

document.onclick = (e) => {
    
    if (window.getComputedStyle(text).getPropertyValue("opacity") === "0") {
        text.style.display = "none"
        console.log(window.getComputedStyle(text).getPropertyValue("display"))
    }
    if (e.target.className === "img") {
        count += 1
    }
    if (count === 20) {
        window.open("2index.html")
    }
}
