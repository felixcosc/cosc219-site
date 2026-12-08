/*
  COSC 219 â€” Lab 10 Â· main.js
  Keep the Bootstrap page from Lab 9. Only the data source changes.
*/

// import withState from ./api.js
import { withState } from "./api.js";

/* Collect the four state panels, as in Lab 9. */
const loadingPanel = document.querySelector("#state-loading");
const errorPanel = document.querySelector("#state-error");
const emptyPanel = document.querySelector("#state-empty");
const loadedPanel = document.querySelector("#state-loaded");
const errorMessage = document.querySelector("#error-message");
const loadButton = document.querySelector("#load");

/* show(state) â€” toggle d-none so exactly one panel is visible. */
function show(state){
    loadingPanel.classList.toggle("d-none", state !== "loading");
    errorPanel.classList.toggle("d-none", state !== "error");
    emptyPanel.classList.toggle("d-none", state !== "empty");
    loadedPanel.classList.toggle("d-none", state !== "loaded");
}

/* card(trail) â€” one .col holding a .card.
   The name and the description go in with textContent. The data now comes
   from a file over HTTP, so this matters more, not less. */
function card(trail){
    const col = document.createElement("div");
    col.className = "col";
    const card = document.createElement("div");
    card.className = "card h-100";
    const body = document.createElement("div");
    body.className = "card-body";
    const title = document.createElement("h5");
    title.className = "card-title";
    title.textContent = trail.name;
    const description = document.createElement("p");
    description.className = "card-text";
    description.textContent = trail.description;
    body.append(title, description);
    card.append(body);
    col.append(card);
    return col;
}

/* load(url) â€” hand withState the four handlers:

     onLoading  show the spinner
     onLoaded   fill the grid, show it
     onEmpty    show the empty message
     onError    put the message in the alert, show it

   Then wire the Load button and call load("data/trails.json") once.

   Test it against all four files by changing the url:
     data/trails.json  data/empty.json  data/nope.json  data/broken.json
*/
async function load(url){
    await withState(url, {
        onLoading: () => {
            show("loading");
        },
        onLoaded: (trails) => {
            loadedPanel.replaceChildren();
            trails.forEach(trail => {
                loadedPanel.append(card(trail));
            });
            show("loaded");
        },
        onEmpty: () => {
            show("empty");
        },
        onError: (message) => {
            errorMessage.textContent = message;
            show("error");
        }
    });
}
loadButton.addEventListener("click", () => {
    load("data/trails.json");
});
load("data/trails.json");