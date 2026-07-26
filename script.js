let btn = document.querySelector("#btn")
let on = document.querySelector("input")
btn.addEventListener("click", function () {
    on.click();
})

on.addEventListener("change", function (dets) {
    //   console.log(dets.target.value); // this is also use and other 
    // console.log(dets.target.files[0].name);
    btn.textContent = dets.target.files[0].name;
})