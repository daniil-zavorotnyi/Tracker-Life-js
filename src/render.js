import { renderCharts, chartStats } from "./chartGraf.js";
import states from "./state.js";
import { startEdit, saveEdit, cancelEdit } from "./edit.js"; 
import { renderTable, renderHeader, renderRow } from "./table.js"; 
import { normalizeSearch, calculatePace, getCalculatedPaceFromTime, getCalculatedPaceFromSeconds, getCalculatedTime, getCalculatedTimeInSeconds } from "./utils.js";
import { setFilter, setSearch, filterEngine } from "./filters.js";
import { renderStats, renderStatsHeader, renderStatsRow, calculateStats } from "./stats.js";
import { addTraining, getTrainingData, addTrainingToArray, validateTraining, showError, resetInputs, deleteTraining } from "./training.js";
import { setSort, clearSort, getSort } from "./sort.js";
import { exportTrainingJSON, importTrainingJSON } from "./exportImport.js";


export function renderEmptyState(message) {
    document.getElementById("empty-state").innerHTML =
        `<p style="color:gray;">${message}</p>`;
    document.getElementById("statisticTable").innerHTML = "";
    document.getElementById("statistic-table").innerHTML = "";

    if(chartStats.chartKm){
        chartStats.chartKm.destroy();
        chartStats.chartKm = null;
    }

    if(chartStats.chartMood){
        chartStats.chartMood.destroy();
        chartStats.chartMood = null;
    }

    document.getElementById("statistic").style.display = "none";
}

export function renderApp(){
    let data = filterEngine();

    if (states.trackingRunArray.length == 0) {
        renderEmptyState("Нету тренеровок");
        return;
    }

    if (data.length == 0) {
        renderEmptyState("Нету фильтра под критерий");
        return;
    }

    document.getElementById("statistic").style.display = "block";
    document.getElementById("empty-state").innerHTML = "";
    renderTable(data);
    renderStats(data);
    renderCharts(data);
}