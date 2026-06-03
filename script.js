const p = document.querySelector(".bird");

setInterval(() => {
    console.log(p.offsetTop);
    if (p.offsetTop < window.innerHeight - 60)
        p.style.top = p.offsetTop + 4 + "px";
}, 1);

// document.addEventListener("keydown", (e) => {
//     if(e.key == "space")
//         p.style.top = p.offsetTop - 40 + "px";
// });
