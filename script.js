let lights = [
  document.getElementById("btn1"),
  document.getElementById("btn2"),
  document.getElementById("btn3")
];

let colors = ["red", "yellow", "green"];
let currentIndex = 0;
let intervalId = null;

function colorchange() {
  if (intervalId !== null) return; // prevent multiple starts

  intervalId = setInterval(() => {
    // turn all lights off
    lights.forEach(light => {
      light.style.backgroundColor = "gray";
    });

    // turn current light on
    lights[currentIndex].style.backgroundColor = colors[currentIndex];

    currentIndex = (currentIndex + 1) % lights.length;
  }, 1000);
}

function stopSignal() {
  clearInterval(intervalId);
  intervalId = null;
  currentIndex = 0;

  // turn all lights off
  lights.forEach(light => {
    light.style.backgroundColor = "gray";
  });
}
