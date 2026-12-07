const model = document.querySelector("#saturn-model");
const rotateButton = document.querySelector("#rotate-toggle");
const resetButton = document.querySelector("#reset-view");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const status = document.querySelector("#ar-status");

let rotating = true;

// Pause and resume Saturn rotation
rotateButton.addEventListener("click", () => {
  rotating = !rotating;

  if (rotating) {
    model.play();
    rotateButton.innerHTML = "Ⅱ Pause rotation";
  } else {
    model.pause();
    rotateButton.innerHTML = "▶️ Resume rotation";
  }

  rotateButton.setAttribute("aria-pressed", String(rotating));
});

// Reset Saturn camera
resetButton.addEventListener("click", () => {
  model.cameraOrbit = "0deg 75deg 3.2m";
  model.fieldOfView = "30deg";
  model.cameraTarget = "auto";
  status.textContent = "View has been reset";
});

// Mobile navigation
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Model loading status
model.addEventListener("load", () => {
  status.textContent = "Saturn is ready! Drag to explore.";
});

model.addEventListener("error", () => {
  status.textContent = "Model could not load. Please check your connection.";
});

// AR status
model.addEventListener("ar-status", event => {
  status.textContent = event.detail.status === "session-started"
    ? "AR experience started!"
    : "Drag to rotate · Pinch to zoom";
});
