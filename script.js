document.getElementById("open1").addEventListener("click", open);
document.getElementById("open2").addEventListener("click", open);
document.getElementById("open3").addEventListener("click", open);
document.getElementById("envelope").addEventListener("click", open);
document.getElementById("letter").addEventListener("click", open);

function open() {
  document.getElementById("letter").style.height = "400px";
  setTimeout(() => {
    document.getElementById("letter").style.bottom = "600px";
    }, 400);
  setTimeout(() => {
    document.getElementById("letter").style.width = "150vw";
    document.getElementById("letter").style.height = "150vh";
    document.getElementById("letter").style.zIndex = "999999";
    document.getElementById("letter").style.left = "-50vw";
    }, 1100);
  setTimeout(() => {
    document.getElementById("letter").style.bottom = "-50vh";
    document.getElementById("open3").style.opacity = "0";
    }, 1700);
  setTimeout(() => {
    window.location.href = "https://example.com";
    }, 2200);
};