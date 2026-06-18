import states from "./state.js";
import { normalizeSearch } from "./utils.js";
import { getSort } from "./sort.js"
import { renderApp } from "./render.js";

export function setFilter(){
    states.filterStates.tags = document.getElementById("filter-tags").value;
    states.filterStates.mood = document.getElementById("filter-mood").value;
    states.filterStates.favoritesOnly = document.getElementById("favorite-button").checked;
    renderApp();
}

export function setSearch(){
    states.filterStates.search = normalizeSearch(
        document.getElementById("search-text").value
    );

    renderApp();
}

export function filterEngine(){
    const search = normalizeSearch(states.filterStates.search);

    let trackingRunArrayFiltred = states.trackingRunArray.filter(item => {

        const tagText = (states.typeOfRun[item.tags] || "").toLowerCase();

        const searchCheck =
            !search ||
            String(item.km).includes(search) ||
            item.tags.includes(search) ||
            tagText.includes(search) ||
            String(item.mood).includes(search) ||
            item.date.toLowerCase().includes(search) ||
            item.note.toLowerCase().includes(search) || 
            states.filterStates.search === ""

        const tagCheck =
            states.filterStates.tags === "all" ||
            item.tags === states.filterStates.tags;

        const moodCheck =
            states.filterStates.mood === "all" ||
            item.mood === Number(states.filterStates.mood);

        const favoriteCheck =
            !states.filterStates.favoritesOnly ||
            item.favorite;

        return searchCheck && tagCheck && moodCheck && favoriteCheck;
    });    

    return getSort(trackingRunArrayFiltred, states.filterStates.sortType, states.filterStates.sortDirection);
}