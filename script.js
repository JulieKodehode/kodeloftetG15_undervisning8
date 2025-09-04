console.log("Hello World");

// Variabler / Variables

/*
const - nøkkelord for å erklære variable
userName - funnet på variable navn
= - setter verdien
"Julie" - (string) verdi til variable
*/
const userName = "Julie"; // String
console.log(userName);
let userAge = 28; // Number
let isPresent = true; // Boolean
// var isPresent = true; = Depricated eller utgått på dato

// Regular Function
function character() {
  console.log("Hello from function");

  const novice = 1;

  const characterName = "Julius"; // String value
  //characterName = "Julie";
  let characterLevel = novice; // Varaiable value
  //characterLevel = 5;
  let isOnline = false; // Boolean value

  // Variable chaining / Variabel knytting
  console.log(
    "Welcome back" +
      " " +
      characterName +
      " " +
      "Level" +
      " " +
      characterLevel +
      " " +
      "Online" +
      " " +
      isOnline
  );
  console.log(
    "Welcome back " +
      characterName +
      " Level " +
      characterLevel +
      " Online " +
      isOnline
  );
  // Template litteral
  console.log(
    `Welcome back ${characterName} Level ${characterLevel} Online ${isOnline}`
  );
}

// Function call / Function trigger
character();

//
//

function hamburgerToggle() {
  console.log("Hi from hamburgerToggle");

  const navListElement = document.querySelector(".navList"); // Bevist brukt klasse for kun et element med det klassenavnet
  console.log(navListElement);

  // Metode 1: Skrive CSS i JS som blir inline-CSS
  /*navListElement.style.display = "flex";
  navListElement.style.flexDirection = "column";*/

  // Metode 2: Endre aktivt klassenavn via external-CSS fil
  navListElement.classList.add("show");
  navListElement.classList.remove("hidden");
}

// Gjør funksjonen tilgjengelig i globalt scope slik at den kan brukes i inline onclick-egenskaper.
globalThis.hamburgerToggle = hamburgerToggle;
