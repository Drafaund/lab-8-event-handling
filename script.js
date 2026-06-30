// Subtask 4.1: Access DOM Elements
const btnClick = document.getElementById("btn-click");
const outputClick = document.getElementById("output-click");

const inputText = document.getElementById("input-text");
const outputInput = document.getElementById("output-input");

const selectColor = document.getElementById("select-color");

const demoForm = document.getElementById("demo-form");
const outputSubmit = document.getElementById("output-submit");

const inputKey = document.getElementById("input-key");
const outputKey = document.getElementById("output-key");

const mouseArea = document.getElementById("mouse-area");
const outputMouse = document.getElementById("output-mouse");

const inputFocus = document.getElementById("input-focus");
const outputFocus = document.getElementById("output-focus");

// --- Event Listeners ---

// Subtask 4.2: Implement click Event
let count = 0;
btnClick.addEventListener("click", function () {
  count++;
  outputClick.textContent = `Counter: ${count}`;
  // Efek visual kecil saat diklik
  outputClick.style.backgroundColor = "#d6eaf8";
  setTimeout(() => (outputClick.style.backgroundColor = "#ecf0f1"), 200);
});

// Subtask 4.3: Implement input and change Events
// Input event: terjadi setiap kali nilai berubah (saat mengetik)
inputText.addEventListener("input", function (e) {
  const val = e.target.value;
  outputInput.textContent = val
    ? `Anda mengetik: "${val}"`
    : "Hasil ketikan akan muncul di sini...";
});

// Change event: terjadi ketika pilihan dropdown berubah
selectColor.addEventListener("change", function (e) {
  document.body.style.backgroundColor = e.target.value;
});

// Subtask 4.4: Implement submit Event
demoForm.addEventListener("submit", function (e) {
  // Mencegah halaman reload (penting!)
  e.preventDefault();

  const username = document.getElementById("username").value;
  outputSubmit.style.display = "block";
  outputSubmit.textContent = `Berhasil! Halo, ${username}. Data telah "dikirim".`;

  // Reset form setelah submit
  demoForm.reset();
});

// Subtask 4.5: Implement keyup Event
inputKey.addEventListener("keyup", function (e) {
  outputKey.textContent = `Key terakhir: "${e.key}" (Code: ${e.code})`;
});

// Subtask 4.6: Implement mouseover and mouseout Events
mouseArea.addEventListener("mouseover", function () {
  mouseArea.style.backgroundColor = "#3498db";
  mouseArea.style.color = "white";
  mouseArea.textContent = "Mouse berada di dalam!";
  outputMouse.textContent = "Status: Mouse Masuk (Over)";
});

mouseArea.addEventListener("mouseout", function () {
  mouseArea.style.backgroundColor = "#eee";
  mouseArea.style.color = "#333";
  mouseArea.textContent = "Arahkan mouse ke kotak ini!";
  outputMouse.textContent = "Status: Mouse Keluar (Out)";
});

// Subtask 4.7: Implement focus and blur Events
inputFocus.addEventListener("focus", function () {
  outputFocus.textContent = "Status: Sedang Fokus (Active)";
  outputFocus.style.color = "#2980b9";
  outputFocus.style.fontWeight = "bold";
});

inputFocus.addEventListener("blur", function () {
  outputFocus.textContent = "Status: Tidak aktif (Blur)";
  outputFocus.style.color = "#333";
  outputFocus.style.fontWeight = "normal";
});
