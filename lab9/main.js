/*
  COSC 219 — Lab 9 · main.js
  The only file that touches the page.
*/

// import TRAIL_IDS from ./api.js
// import loadSome and uiState from ./app.js
import { TRAIL_IDS, fetchTrail } from "./api.js";
import { uiState } from "./app.js";

/* Collect the four state panels by id. */
const loadingPanel = document.getElementById("state-loading");
const errorPanel = document.getElementById("state-error");
const emptyPanel = document.getElementById("state-empty");
const loadedPanel = document.getElementById("state-loaded");
const template = document.getElementById("trail-card-template");
const trailList = document.getElementById("trail-list");
const loadButton = document.getElementById("load-button");
/* show(state) — toggle d-none so exactly ONE panel is visible.

   Bootstrap's d-none is display:none, so this needs no CSS of your own:
     el.classList.toggle("d-none", name !== state);
*/
function showState(name){
  loadingPanel.classList.toggle("d-none", name !== "loading");
  errorPanel.classList.toggle("d-none", name !== "error");
  emptyPanel.classList.toggle("d-none", name !== "empty");
  loadedPanel.classList.toggle("d-none", name !== "loaded");
}

/* card(trail) — one column holding a .card.

   You may build the card's shell with a template string, because it
   contains no data. The trail's name and description go in AFTERWARDS
   with textContent. Lab 7's rule has not changed. */
function renderTrail(trail){
  
  const card = template.content.cloneNode(true);
  const title = card.querySelector(".card-title");
  const description = card.querySelector(".card-text");
  title.textContent = trail.name;
  description.textContent = `${trail.km} km — ${trail.rating}`;
  return card;
}

/* load() — the sequence:

     1. show the loading state
     2. await the data
     3. work out the state with uiState, fill the grid if it is "loaded"
     4. show that state
     5. if anything throws, put the message in the error panel and show it
*/
async function loadTrails(){
  showState("loading");
  try {
    const selectedRating = document.getElementById("rating-select").value;
    const searchTerm = document.getElementById("search-input").value.trim().toLowerCase();
    const trails = await Promise.all(
      TRAIL_IDS.map(id => fetchTrail(id))
    );
    const filteredTrails = trails.filter(trail => {
      const matchesRating = selectedRating === "all" || trail.rating === selectedRating;
      const matchesSearch = trail.name.toLowerCase().includes(searchTerm);
      return matchesRating && matchesSearch;
    });
    const state = uiState({
      loading: false,
      error: null,
      items: filteredTrails
    });
    trailList.replaceChildren();
    if(state === "loaded"){
      filteredTrails.forEach(trail => {
        trailList.append(renderTrail(trail));
      });
    }
    showState(state);
  } catch(error){
    errorPanel.textContent = error.message;
    showState("error");
  }
}

/* Wire the Load button, then call load() once so the page is not blank. */
loadButton.addEventListener("click", loadTrails);
loadTrails();