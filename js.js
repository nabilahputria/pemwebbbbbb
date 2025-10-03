// Highlight Jadwal Hari Rabu
document.getElementById("highlightBtn").addEventListener("click", function() {
    let rows = document.querySelectorAll("table tr");
    rows.forEach(row => {
      if (row.cells[0] && row.cells[0].innerText === "Rabu") {
        row.classList.toggle("highlight");
      }
    });
  });
  
  // Jam Digital
  function updateClock() {
    let now = new Date();
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById("clock").innerText = `${hours}:${minutes}:${seconds}`;
  }
  
  setInterval(updateClock, 1000);
  updateClock();
  