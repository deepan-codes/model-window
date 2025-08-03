const hid = document.querySelector(".pop-window");
const close = document.querySelector(".close");
const button = document.querySelectorAll(".btn");
close.addEventListener("click", function () {
  hid.classList.add("hidden");
  document.querySelector(".external-window").classList.add("hidden");
});
document
  .querySelector(".external-window")
  .addEventListener("click", function () {
    hid.classList.add("hidden");
    document.querySelector(".external-window").classList.add("hidden");
  });
for (let i = 0; i < button.length; i++) {
  button[i].addEventListener("click", function () {
    hid.classList.remove("hidden");
    document.querySelector(".external-window").classList.remove("hidden");
  });
}
document.addEventListener("keydown", function (e) {
  console.log(e);
  if (e.key === "Escape") {
    if (!hid.classList.contains("hidden")) {
      hid.classList.add("hidden");
      document.querySelector(".external-window").classList.add("hidden");
    }
  }
});
