const gallery = document.getElementById("dataset-plots");
const controls = document.getElementById("dataset-gallery-controls");
const charts = [...gallery.querySelectorAll(".dataset-plot")];
const position = controls.querySelector(".dataset-gallery-position");
let current = 0;

function showChart(index) {
  current = (index + charts.length) % charts.length;
  charts.forEach((chart, chartIndex) => {
    chart.hidden = chartIndex !== current;
  });
  position.textContent = `${current + 1} of ${charts.length}`;
}

controls.querySelectorAll("button[data-step]").forEach((button) => {
  button.addEventListener("click", () => showChart(current + Number(button.dataset.step)));
});

showChart(0);
gallery.classList.add("is-gallery");
controls.hidden = false;
