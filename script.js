const qrInput = document.querySelector("#qrInput");
const generateBtn = document.querySelector("#generateBtn");
const qrPopup = document.querySelector("#qrPopup");
const qrImg = document.querySelector("#qrImg");
const downloadBtn = document.querySelector("#downloadBtn");
const closeBtn = document.querySelector("#closeBtn");

const url = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=";

generateBtn.addEventListener("click", () => {
  if (!qrInput.value) {
    alert("Enter Text or URL first");
  } else {
    const imgUrl = url + qrInput.value;
    qrImg.setAttribute("src", imgUrl);
    setTimeout(() => {
      qrPopup.classList.add("show");
    }, 1000);
  }
});

downloadBtn.addEventListener("click", () => {
  const imgUrl = url + qrInput.value;
  fetch(imgUrl)
    .then((res) => res.blob())
    .then((blob) => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "qr.jpg";
      link.click();
    });
});

closeBtn.addEventListener("click", () => {
  qrPopup.classList.remove("show");
});
