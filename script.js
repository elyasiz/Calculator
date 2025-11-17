const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const historyContainer = document.getElementById("history");
const toggle = document.getElementById("toggle-theme");

let history = []; // Menyimpan riwayat perhitungan (ekspresi + hasil)

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    // 🔹 Abaikan tombol Dark Mode agar tidak muncul di display
    if (btn.id === "toggle-theme") return;

    if (btn.textContent === "C") {
      display.value = "";

    /* ➕ Fitur baru: Tombol backspace */
    } else if (btn.textContent === "←") {
      display.value = display.value.slice(0, -1);

    } else if (btn.textContent === "=") {
      try {
        const expression = display.value;
        const result = eval(expression);

        // Tampilkan hasil di layar
        display.value = result;

        // Simpan ke history (contoh: "7 + 3 = 10")
        const record = `${expression} = ${result}`;
        history.push(record);
        updateHistory();

      } catch {
        display.value = "Error";
      }

    } else {
      display.value += btn.textContent;
    }
  });
});

function updateHistory() {
  // Batasi maksimal 5 riwayat terakhir
  const recent = history.slice(-5);
  historyContainer.innerHTML = "";
  recent.forEach(item => {
    const div = document.createElement("div");
    div.textContent = item;
    historyContainer.appendChild(div);
  });
}

/* ➕ Fitur baru: Tombol Dark Mode */
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

/* ➕ Fitur baru: Input lewat Keyboard */
document.addEventListener("keydown", (e) => {
  if (/[0-9+\-*/.]/.test(e.key)) {
    display.value += e.key;
  }
  if (e.key === "Enter") {
    try {
      const expression = display.value;
      const result = eval(expression);
      display.value = result;
      const record = `${expression} = ${result}`;
      history.push(record);
      updateHistory();
    } catch {
      display.value = "Error";
    }
  }
  if (e.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }
});
