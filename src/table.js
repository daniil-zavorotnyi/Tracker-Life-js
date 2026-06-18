import states from "./state.js";
import { deleteTraining, toggleFavorite} from "./training.js";
import { startEdit } from "./edit.js";
import { setFilter, setSearch, filterEngine } from "./filters.js";
import { renderApp } from "./render.js";
import { getCalculatedTime, getCalculatedPaceFromSeconds, getCalculatedPaceFromTime, getCalculatedTimeInSeconds } from "./utils.js"; 

export function renderTable(data){
    const headerTable = document.getElementById("statistic-table");
    headerTable.innerHTML = renderHeader();
    
    for (let i = 0; i < data.length; i++) {
        renderRow(data, i)
    }
}

export function renderHeader(){
    let headerText = "";

    let sortIcon = states.filterStates.sortDirection == "asc" ? "<span style='font-size: 15px; color: #999999;'>▲</span>" : "<span style='font-size: 15px; color: #999999;'>▼</span>";
    let buttonClearSort = `<button class="button-clear-sort">×</button>`;
    let sortControls = `${sortIcon}${buttonClearSort}`;

    const sortTypeNameColumnStandard = {
        favorite: `<span data-sort="favorite">Избр.</span>`,
        date: `<span data-sort="date">Дата</span>`,
        km: `<span data-sort="km">Километраж</span>`,
        timeInSeconds: `<span data-sort="timeInSeconds">Время</span>`,
        pace: `<span data-sort="pace">Pace</span>`,
        mood: `<span data-sort="mood">Настроение</span>`,
        tags: `<span data-sort="tags">Теги</span>`,
        note: `<span data-sort="note">Заметка</span>`
    }

    let sortTypeNameColumnModifed = {
        ...sortTypeNameColumnStandard
    }

    if (sortTypeNameColumnModifed[states.filterStates.sortType]) {
        sortTypeNameColumnModifed[states.filterStates.sortType] += sortControls;
    }

    headerText = `<tr>
            <td class='not-selected-cursor'>${sortTypeNameColumnModifed.favorite}</td>
            <td class='not-selected-cursor'>${sortTypeNameColumnModifed.date}</td>
            <td class='not-selected-cursor'>${sortTypeNameColumnModifed.km}</td>
            <td class='not-selected-cursor'>${sortTypeNameColumnModifed.timeInSeconds}</td>
            <td class='not-selected-cursor'>${sortTypeNameColumnModifed.pace}</td>
            <td class='not-selected-cursor'>${sortTypeNameColumnModifed.mood}</td>
            <td class='not-selected-cursor'>${sortTypeNameColumnModifed.tags}</td>
            <td class='not-selected-cursor'>${sortTypeNameColumnModifed.note}</td>
            <td>Действия</td>
        </tr>`;

    return headerText;
}

export function renderRow(data, i){
    const headerTable = document.getElementById("statistic-table");
    const tableTr = document.createElement("tr");

    const tableAllTd = {
        favoriteTd: document.createElement("td"),
        dateTd: document.createElement("td"),
        kmTd: document.createElement("td"),
        durationTd: document.createElement("td"),
        paceTd: document.createElement("td"),
        moodTd: document.createElement("td"),
        tagsTd: document.createElement("td"),
        noteTd: document.createElement("td"),
        actionDeleteTd: document.createElement("td")
    }

    let allTdName = ["favoriteTd", "dateTd", "kmTd", "durationTd", "paceTd", "moodTd", "tagsTd", "noteTd", "actionDeleteTd"];

    const actionDeleteButton = document.createElement("button");
    actionDeleteButton.textContent = "Удалить";
    actionDeleteButton.addEventListener("click",() => deleteTraining(data[i].id));
    actionDeleteButton.style.margin = "5px";

    const actionEditButton = document.createElement("button");
    actionEditButton.textContent = "Изменить";
    actionEditButton.addEventListener("click",() => startEdit(data[i].id));
    actionEditButton.style.margin = "5px";

    tableAllTd.favoriteTd.textContent = data[i].favorite ? "⭐": "☆";
        
    tableAllTd.favoriteTd.addEventListener("click", () => toggleFavorite(data[i].id));
    tableAllTd.favoriteTd.setAttribute("class", `not-selected-cursor`);

    tableAllTd.dateTd.textContent = data[i].date;
    tableAllTd.kmTd.textContent = data[i].km;
    tableAllTd.moodTd.textContent = data[i].mood;

    const time = getCalculatedTime(data[i].timeInSeconds);

    let hourCalculated = time.hours;
    let minuteCalculated = time.minutes;
    let secondCalculated = time.seconds;

    let minuteOutput = minuteCalculated < 10 ? "0" + minuteCalculated : minuteCalculated;
    let secondOutput = secondCalculated < 10 ? "0" + secondCalculated : secondCalculated;

    tableAllTd.durationTd.textContent = hourCalculated == 0 ? `${minuteOutput}:${secondOutput}` : `${hourCalculated}:${minuteOutput}:${secondOutput}`;

    tableAllTd.paceTd.textContent = getCalculatedPaceFromSeconds(data[i].timeInSeconds, data[i].km);

    switch(data[i].mood){
        case 1:
            tableAllTd.moodTd.style.backgroundColor = "red";
        break;
        case 2:
            tableAllTd.moodTd.style.backgroundColor = "orange";
        break;
        case 3:
            tableAllTd.moodTd.style.backgroundColor = "yellow";
        break;
        case 4:
            tableAllTd.moodTd.style.backgroundColor = "greenyellow";
        break;
        case 5:
            tableAllTd.moodTd.style.backgroundColor = "green";
        break;
    }

    if(data[i].tags){
        tableAllTd.tagsTd.textContent = states.typeOfRun[data[i].tags];
    }
        
    tableAllTd.noteTd.textContent = data[i].note !== "" ? data[i].note : "Опис. отсут.";

    tableAllTd.actionDeleteTd.appendChild(actionDeleteButton);
    tableAllTd.actionDeleteTd.appendChild(actionEditButton);
    allTdName.forEach((item)=> {
        tableTr.appendChild(tableAllTd[item]);
    });

    headerTable.appendChild(tableTr);
}