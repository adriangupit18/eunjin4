const upload = document.querySelector("#portfolio-upload");
const portfolioImage = document.querySelector("#portfolio-image");

upload.addEventListener("change", () => {
  const file = upload.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    portfolioImage.src = reader.result;
  };
  reader.readAsDataURL(file);
});
