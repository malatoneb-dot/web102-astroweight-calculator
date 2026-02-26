  var planets = [     // Planets & their gravity relative to Earth
        ['Pluto', 0.06], 
        ['the Moon', 0.1655], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['the Sun', 27.9] 
    ]; 

    planets.reverse(); // Reversed order of planets 

    function getPlanets(){ // Build dropdown list from planets 
        const select = document.getElementById("planets"); // Gets dropdown element to add options to it
              select.innerHTML = ""; // Resets dropdown otherwise "— Select —" shows twice when page is refreshed
        
        const blank = document.createElement("option"); // Creates no selected option as default
              blank.value = ""; // Required so astronaut can return to default position
              blank.text = "— Select —"; // User sees this if no planet selected
              blank.selected = true;     // start here on page load
              select.appendChild(blank);

        planets.forEach(function(current) { // for each item in the planets array, call the function that takes the 'current' argument
            // Each item represents one row of data, so we create a new dropdown option in memory for that row
            const option = document.createElement("option"); // value of each option should be the planet's name
            option.text = current[0]; // This is the text that the user sees in the dropdown, which is also derived from the first item in each row of the planets array (planet's name)
            option.value = current[0];
          
            if (current[0] === "Sun") { // check if Sun & add 'the'
            option.text = "the Sun"; 
            }
            else if (current[0] === "Moon") { // check if Moon & add 'the'
            option.text = "the Moon"; 
            }
            else
            {
            option.text = current[0]; // for all other planets
          }
            select.appendChild(option); // attach the fully configured option to the dropdown so it becomes visible on the page
        });
    }

    function calculateWeight(weight, planetName) { 

      let gravity = 0; // declare a variable to hold the gravity value equal to zero because we will be replacing it with the correct value from the planets array
           for (let i = 0; i < planets.length; i++) { // loop over all planets in the array; .lenghth is the number of rows in the planets array, so this loop will check each row one by one
            if (planets[i][0] === planetName) { // and check to see if the first value in the current row matches the planetName passed into the function to find the correct planet
                gravity = planets[i][1]; // at the position [1]-index of the [i]th-row of the 'planets' array is the gravity value
                break; // exit the loop since we found the correct planet
            }
        }
        let result = weight * gravity;// calculated weight by multiplying the user's weight by the planet's gravity; 
        return result.toFixed(2); // round to 2 decimal places 
    } 

    function handleClickEvent(e) { // Validate user input & call calculateWeight() when button is clicked

        let userWeight = document.getElementById("user-weight"); // Retrieve input element ID
        let planetName = document.getElementById("planets");
        let output = document.getElementById("output");
        // Declare variables for calculateWeight() call later
        let weight = Number(userWeight.value); // Checks if input is a number
        let planetSelect = planetName.value; // Get selected planet from dropdown

        if (planetName.value === "") { // check if the user has selected a planet
            output.textContent = "Select a planet first.";
            return; 
        } 
          else { //this else statement is showing that the planet is selected, so now we can check the weight input; if the else statement is not here, then the weight input will not be validated if the user clicks the button without selecting a planet first, which would cause an error since calculateWeight() requires a valid planet name to work

            if (!weight || weight <= 0) { // check input is a number & greater than zero
                output.textContent = "Enter numerical weight greater than 0.";
                return;
             }
            }

        let result = calculateWeight(weight, planetSelect);
        
        output.textContent = `If you were on ${planetSelect}, you would weigh ${result}lbs!`;
    }
        
document.addEventListener("DOMContentLoaded", () => {
  // 1) Build dropdown
  getPlanets();

  // 2) Button click still works
  const button = document.getElementById("calculate-button");
  button.addEventListener("click", handleClickEvent);

  // 3) Astronaut movement setup
  const planetSelect = document.getElementById("planets");
  const astro = document.getElementById("astronaut");

  // Safety check (helps debugging)
  if (!planetSelect || !astro) {
    console.log("Missing #planets or #astronaut element");
    return;
  }
  
//Move astronaut to selected planet
  const astronautPositions = {
    start:  { left: 77.5, top: 61.2 }, // starting position bottom right

    //TOP row
    'the Sun':  { left: 23, top: 32 },
    Mercury:    { left: 41, top: 32 },
    Venus:      { left: 59, top: 32 },
    Earth:      { left: 77, top: 32 },

    //MIDDLE row
    Mars:       { left: 23, top: 44 },
    Jupiter:    { left: 41, top: 44 },
    Saturn:     { left: 59, top: 44 },
    Uranus:     { left: 77, top: 44 },

    //BOTTOM row
    Neptune:    { left: 23, top: 57 },
    'the Moon': { left: 41, top: 57 },
    Pluto:      { left: 59, top: 57 },
  };

  function moveAstronautTo(planetName) {
    const key = planetName || "start"; // default to "start" if no planet selected
    const pos = astronautPositions[key];
    if (!pos) {
      console.log("No position for:", planetName);
      return;
    }
    astro.style.left = `${pos.left}%`;
    astro.style.top = `${pos.top}%`;    

  spaceWalk();
}

// Bouncy astronaut 
function spaceWalk() {
  astro.style.transform = "translate(-50%, -50%) scale(1.06)";
  setTimeout(() => {
    astro.style.transform = "translate(-50%, -50%) scale(1)";
  }, 120);
}

  // Move when selection changes
  planetSelect.addEventListener("change", () => {
    moveAstronautTo(planetSelect.value);
  });

  // Set initial location on load
  moveAstronautTo(planetSelect.value);
});


//----------------DEBBUGGING CODE - IGNORE-----------------------
const calc = document.querySelector(".calculator");

calc.addEventListener("click", (e) => {
  const rect = calc.getBoundingClientRect();

  const xPct = ((e.clientX - rect.left) / rect.width) * 100;
  const yPct = ((e.clientY - rect.top) / rect.height) * 100;

  console.log(`x: ${xPct.toFixed(1)}%, y: ${yPct.toFixed(1)}%`);
});

//----------------END OF DEBBUGGING CODE - IGNORE-----------------------
//NEXT, COULD TRY ADDING PLANET NAMES WHEN CURSOR HOVERS OVER EACH PLANET, 
// OR MAKE THE STARS ANIMATE,
// OR ADD A CONVERSION TO KILOGRAM BUTTON




