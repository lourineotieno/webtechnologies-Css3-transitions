
/* =========================================================
   Project: Bringing Web Pages to Life with CSS & JavaScript
   Developer: Lourine Otieno
   File: script.js
   Description: Demonstrates functions, parameters, return values, 
                scope, and integration with CSS animations.
   ========================================================= */


/* ---------- PART 2: JavaScript Functions, Scope & Return Values ---------- */

// Global variable (accessible anywhere)
let clickCount = 0;

/**
 * Function: calculateScale
 * Description: Increases the size of an element based on click count
 * @param {number} clicks - total number of button clicks
 * @returns {number} - the new scale value
 */
function calculateScale(clicks) {
  // Local variable (only accessible within this function)
  let baseScale = 1;
  return baseScale + clicks * 0.1;
}

/**
 * Function: updateButton
 * Description: Updates the button text and scale dynamically
 */
function updateButton() {
  clickCount++;
  const btn = document.getElementById('magicBtn');
  const scaleValue = calculateScale(clickCount); // function with parameter and return value

  // Apply transformation and update content
  btn.style.transform = `scale(${scaleValue})`;
  btn.textContent = `Clicked ${clickCount} times!`;
}


/* ---------- PART 3: Combining CSS + JavaScript Animations ---------- */

// Get references to DOM elements
const box = document.querySelector('.box');
const btn = document.getElementById('magicBtn');

// Event listener for button click
btn.addEventListener('click', () => {
  updateButton(); // Reuse function logic

  // Add "bounce" class to trigger CSS animation
  box.classList.add('bounce');

  // Remove class after animation ends so it can replay next time
  setTimeout(() => {
    box.classList.remove('bounce');
  }, 1000);
});
