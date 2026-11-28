let counter = 0;
let isdark = 1;

const counterdisplay = document.getElementById('counter-value');
const incrementbtn = document.getElementById('increment');
const decrementbtn = document.getElementById('decrement');
const resetbtn = document.getElementById('reset');
const themebtn = document.getElementById('toggle-theme');

function updateCounter(){
  counterdisplay.textContent = counter;
  localStorage.setItem("counter-value",counter);
}
updateCounter();

incrementbtn.addEventListener("click" , () => { 
  counter++;
  updateCounter();
});
decrementbtn.addEventListener("click", () => {
  if(counter > 0){
    counter--;
  } else{alert("Counter cannot be negetive")};
  updateCounter();
});
resetbtn.addEventListener("click",() => {counter = 0; updateCounter();});

function applyTheme(isDark) {
  document.body.classList.toggle( "dark", isDark );
  themebtn.setAttribute("aria-pressed", String(isDark));
  localStorage.setItem("counter-theme", isDark ? "dark" : "light");
}

themebtn.addEventListener("click", () => {
  const nextDark = !document.body.classList.contains("dark");
  applyTheme(nextDark);
});

const savedTheme = localStorage.getItem("counter-theme");
applyTheme(savedTheme === "dark");
const savedCounter = localStorage.getItem("counter-value");
updateCounter(savedCounter);