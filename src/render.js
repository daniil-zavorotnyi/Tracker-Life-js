export function renderEmptyState(message) {
    document.getElementById("empty-state").innerHTML =
        `<p style="color:gray;">${message}</p>`;
    document.getElementById("statisticTable").innerHTML = "";
    document.getElementById("statistic-table").innerHTML = "";

    if(chartKm){
        chartKm.destroy();
        chartKm = null;
    }

    if(chartMood){
        chartMood.destroy();
        chartMood = null;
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