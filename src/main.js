import { loadFromStorage } from "./storage.js";
import { initEventListeners } from "./events.js";
import { renderApp } from "./render.js";

loadFromStorage();
initEventListeners();
renderApp();