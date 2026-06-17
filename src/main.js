import { renderCharts, chartKm, chartMood } from "./chartGraf.js";
import { loadFromStorage, saveToStorage } from "./storage.js";
import states from "./state.js";
import { startEdit, saveEdit, cancelEdit } from "./edit.js"; 
import { renderTable, renderHeader, renderRow } from "./table.js"; 


loadFromStorage();

function renderEmptyState(message) {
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

function renderStats(data){
    const statisticTable = document.getElementById("statisticTable");
    const stats = calculateStats(data);

    statisticTable.innerHTML = renderStatsHeader();
    statisticTable.appendChild(renderStatsRow(stats));
}

function renderStatsHeader(){
    return `
        <tr id="statisticTr">
            <td>Количество тренеровок</td>
            <td>Всего км</td>
            <td>Средний pace</td>
            <td>Средние настроение</td>
        </tr>`;
}

function renderStatsRow(stats){
    const ruseltStatisticTr = document.createElement("tr");
    const statisticKmTd = document.createElement("td");
    const statisticAmountOfTrainingTd = document.createElement("td");
    const statisticAvgMoodTd = document.createElement("td");
    const statisticAvgPaceTd = document.createElement("td");

    statisticKmTd.textContent = stats.statisticKm;
    statisticAmountOfTrainingTd.textContent = stats.statisticAmountOfTraining;
    statisticAvgMoodTd.textContent = stats.statisticAvgMood;
    statisticAvgPaceTd.textContent = stats.statisticAvgPace;

    ruseltStatisticTr.appendChild(statisticAmountOfTrainingTd);
    ruseltStatisticTr.appendChild(statisticKmTd);
    ruseltStatisticTr.appendChild(statisticAvgPaceTd);
    ruseltStatisticTr.appendChild(statisticAvgMoodTd);
    return ruseltStatisticTr;
}

function calculateStats(data){
    let statisticState = {
        statisticAmountOfTraining: data.length,
        statisticKm: 0,
        statisticAvgMood: 0,
        statisticAvgPace: null
    }

    let statisticSumSeconds = 0;
    let statisticSumMood = 0;

    data.forEach((item) => {
        statisticState.statisticKm += item.km;
        statisticSumMood += item.mood;
        statisticSumSeconds += item.timeInSeconds;
    });

    statisticState.statisticAvgMood = data.length > 0 ? (statisticSumMood / data.length).toFixed(2) : 0;
    statisticState.statisticAvgPace = getCalculatedPaceFromSeconds(statisticSumSeconds, statisticState.statisticKm)
    
    return statisticState;
}

function renderApp(){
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

function addTraining(){  
    let data = getTrainingData();
    let error = validateTraining(data);

    if(error){
        showError(error);
        return;
    }

    addTrainingToArray(data);
    saveToStorage();
    renderApp();
    resetInputs();
}

function getTrainingData(){
    let date = document.getElementById("date").value;
    let km = Number(document.getElementById("km").value);
    let mood = Number(document.getElementById("mood").value);
    let note = document.getElementById("note").value;
    let tags = document.getElementById("tags").value;

    let durationHour = Number(document.getElementById("duration-hour").value);
    let durationMinute = Number(document.getElementById("duration-minute").value);
    let durationSecond = Number(document.getElementById("duration-second").value);

    let timeInSeconds = getCalculatedTimeInSeconds(durationHour, durationMinute, durationSecond);

    return {
        date,
        km,
        mood,
        note, 
        tags, 
        timeInSeconds
    }
}

function addTrainingToArray(data){
    states.trackingRunArray.push(
        {
            id: Date.now(),
            ...data,
            favorite: false
        }
    );

    states.trackingRunArray.sort((a, b) => 
        new Date(a.date) - new Date(b.date)
    );
}

function validateTraining(data){
    if(data.date == ''){  
        return " Error: Выбери дату!";
    }
    if(data.timeInSeconds <= 0){
        return " Error: Впишы время";
    }
    if(data.km <= 0 ||  !data.km){
        return" Error: Впишы км больше 0!";
    }
    
    return null;
}

function showError(message){
    const errorDiv = document.getElementById("error");

    const errorOutput = document.createElement("p");
    errorOutput.classList.add("error"); 
    errorOutput.textContent = message;

    errorDiv.innerHTML = "";
    errorDiv.appendChild(errorOutput);
}

function resetInputs(){
    document.getElementById("date").value = '';
    document.getElementById("km").value = '';
    document.getElementById("mood").value = 1;
    document.getElementById("note").value = '';
    document.getElementById("duration-hour").value = 0;
    document.getElementById("duration-minute").value = 0;
    document.getElementById("duration-second").value = 0;
}

function deleteTraining(id){
    let newArray = states.trackingRunArray.filter((item) => item.id !== id);
    states.trackingRunArray.length = 0;
    states.trackingRunArray.push(...newArray)
    saveToStorage();
    renderApp();
}

function setFilter(){
    states.filterStates.tags = document.getElementById("filter-tags").value;
    states.filterStates.mood = document.getElementById("filter-mood").value;
    states.filterStates.favoritesOnly = document.getElementById("favorite-button").checked;
    renderApp();
}

function setSort(type){
    if(states.filterStates.sortDirection == null || states.filterStates.sortType != type){
        states.filterStates.sortDirection = "asc";
    }else if(states.filterStates.sortDirection == "asc") {
        states.filterStates.sortDirection = "desc";
    }else if(states.filterStates.sortDirection == "desc"){
        states.filterStates.sortDirection = "asc" ;
    }

    states.filterStates.sortType = type;

    renderApp();
}

function clearSort(){
    states.filterStates.sortType = null;
    states.filterStates.sortDirection = null;
    console.log(states.filterStates.sortType);
    renderApp();
}

function getSort(trackingRunArrayFiltred, sortType, sortDirection){
    trackingRunArrayFiltred.sort((a, b) => { 
        let result = 0;
        let bValue;
        let aValue;
        if(sortType != "pace"){
            aValue = a[sortType];
            bValue = b[sortType];
        }else {
            aValue = a.timeInSeconds / a.km;
            bValue = b.timeInSeconds / b.km;
        }
        
        if(sortType == "date"){
            aValue = new Date(aValue);
            bValue = new Date(bValue);
        }

        if(sortType == "tags"){
            aValue = typeOfRun[a.tags];
            bValue = typeOfRun[b.tags];
        }

        if(sortType == "favorite"){
            aValue = a.favorite ? 1 : 0;
            bValue = b.favorite ? 1 : 0;
        }

        if(sortType == "note"){
            if(!Number.isNaN(parseInt(aValue)) && !Number.isNaN(parseInt(bValue))){
                aValue = parseInt(aValue);
                bValue = parseInt(bValue);
            }
        }

        if(typeof aValue === "number" || sortType == "date"){
            result = aValue - bValue;
        }else if(typeof aValue === "string"){
            result = aValue.localeCompare(bValue);
        }

        return sortDirection == "asc" ? result : -result;
    });

    return trackingRunArrayFiltred;
}

const runSearchIndex = Object.entries(states.typeOfRun).flatMap(
    ([key, value]) => [key, value.toLowerCase()]
);

function normalizeSearch(input){
    return input?.trim().toLowerCase() || "";
}

function setSearch(){
    states.filterStates.search = normalizeSearch(
        document.getElementById("search-text").value
    );

    renderApp();
}

function toggleFavorite(toggleId) {
    const favoriteObj = states.trackingRunArray.find(item => item.id === toggleId);
    if (!favoriteObj) return;

    favoriteObj.favorite = !favoriteObj.favorite;

    saveToStorage();
    renderApp();
    states.editingId = null;
}

function calculatePace(durationHourInputId, durationMinuteInputId, durationSecondInputId, kmInputId, paceOutputId){
    let durationHourInput = document.getElementById(durationHourInputId);
    let durationMinuteInput = document.getElementById(durationMinuteInputId);
    let durationSecondInput = document.getElementById(durationSecondInputId);
    let kmInput = document.getElementById(kmInputId);

    let paceOutput = document.getElementById(paceOutputId);

    paceOutput.innerHTML = getCalculatedPaceFromTime(durationHourInput.value, durationMinuteInput.value, durationSecondInput.value, kmInput.value);
}

function getCalculatedPaceFromTime(durationHour, durationMinute, durationSecond, km){
    let timeSecondsResult = parseInt(Number(durationSecond) + (Number(durationMinute) * 60) + (Number(durationHour) * 60 * 60));

    let paceCalculated = timeSecondsResult / Number(km);
    let paceCalculatedMinute = parseInt(paceCalculated / 60);
    let paceCalculatedSeconds = parseInt(paceCalculated % 60);

    let paceString = `${paceCalculatedMinute}:${paceCalculatedSeconds < 10 ? "0" + paceCalculatedSeconds : paceCalculatedSeconds}`;

    if((Number(durationHour) != 0 || Number(durationMinute) != 0 || Number(durationSecond) != 0) && Number(km) > 0){
        return `${paceString} мин/км`;
    }else {
        return ` - мин/км`;
    }
}

function getCalculatedPaceFromSeconds(timeSecondsResult, km){
    let paceCalculated = timeSecondsResult / Number(km);
    let paceCalculatedMinute = parseInt(paceCalculated / 60);
    let paceCalculatedSeconds = parseInt(paceCalculated % 60);

    let paceString = `${paceCalculatedMinute}:${paceCalculatedSeconds < 10 ? "0" + paceCalculatedSeconds : paceCalculatedSeconds}`;

    if(Number(timeSecondsResult) && Number(km) > 0){
        return `${paceString} мин/км`;
    }else {
        return ` - мин/км`;
    }
}

function getCalculatedTime(timeInSeconds){
    let hourCalculated = parseInt(timeInSeconds / 3600);
    let minuteCalculated = parseInt((timeInSeconds % 3600) / 60);
    let secondCalculated = parseInt(timeInSeconds % 60);

    return {
        hours: hourCalculated,
        minutes: minuteCalculated,
        seconds: secondCalculated
    }
}

function getCalculatedTimeInSeconds(hours, minutes, seconds){
    return Number(seconds) + (Number(minutes) * 60) + (Number(hours) * 60 * 60);
}

function filterEngine(){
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
            item.note.toLowerCase().includes(search);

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

    return getSort(states.trackingRunArray, states.filterStates.sortType, states.filterStates.sortDirection);
}

function exportTrainingJSON(){
    let exportTrainingArray = JSON.stringify(states.trackingRunArray);
    let exportLinkJSONElement = document.getElementById("export-json-link");

    const blob = new Blob([exportTrainingArray], {
    type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    exportLinkJSONElement.href = url;
}

function initEventListeners(){//законьчить потом!!!!
    let importFile = document.getElementById("file-import");
    document.getElementById("add-training-button").addEventListener("click", addTraining);
    document.getElementById("filter-button").addEventListener("click", setFilter);
    document.getElementById("search-text").addEventListener("input", setSearch);
    document.getElementById("search-text").addEventListener("change", setSearch);
    document.getElementById("button-cancel-edit")?.addEventListener("click", cancelEdit);
    document.getElementById("button-save-edit")?.addEventListener("click", saveEdit);
    ["duration-hour", "duration-minute", "duration-second", "km"]?.forEach(id => {
        document.getElementById(id)?.addEventListener("input", () => {
            calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output');
        });
    });
    ["edit-duration-hour", "edit-duration-minute", "edit-duration-second", "km"]?.forEach(id => {
        document.getElementById(id)?.addEventListener("input", () => {
            calculatePace('edit-duration-hour', 'edit-duration-minute', 'edit-duration-second', 'edit-km', 'edit-pace-output');
        });
    });
    document.getElementById("export-json-link").addEventListener("click", exportTrainingJSON);
    importFile.addEventListener('change', () => {
    const file = importFile.files[0];
    const reader = new FileReader();
    let importFileOutput = null;

    if(file){
        reader.readAsText(file);
    }

    reader.addEventListener("load", () => {
        importFileOutput =  reader.result;
        let importFileArray = JSON.parse(importFileOutput);
        for (let i = 0; i < importFileArray.length; i++) {
            let isId = false;
            for (let j = 0; j < states.trackingRunArray.length; j++) {
                if(importFileArray[i].id == states.trackingRunArray[j].id){
                    isId = true;
                    break;
                }
            }
            if(!isId){
                states.trackingRunArray.push(importFileArray[i]);
            }
        }
        renderApp();
        saveToStorage();
    });
});
}

initEventListeners();
renderApp();

///Оставить!!!! Экспорт файла любого или csv
// function exportTrainingCSV(){ 
//     let exportTrainingArray = trackingRunArray;

//     let exportTrainingCSV = `id,favorite,date,km,time,pace,mood,tags,note\n`;

//     for (let i = 0; i < exportTrainingArray.length; i++) {
//         let idText = exportTrainingArray[i].id;
//         let favoriteText = exportTrainingArray[i].favorite ? "yes": "no" ;
//         let dateText = exportTrainingArray[i].date;
//         let kmText = exportTrainingArray[i].km;

//         let timeText;

//         let time = getCalculatedTime(exportTrainingArray[i].timeInSeconds);

//         let hourCalculated = time.hours;
//         let minuteCalculated = time.minutes;
//         let secondCalculated = time.seconds;

//         let minuteOutput = minuteCalculated < 10 ? "0" + minuteCalculated : minuteCalculated;
//         let secondOutput = secondCalculated < 10 ? "0" + secondCalculated : secondCalculated;

//         if(hourCalculated == 0){
//             timeText = `${minuteOutput}:${secondOutput}`;
//         }else {
//             timeText = `${hourCalculated}:${minuteOutput}:${secondOutput}`;
//         }
//         let paceText = getCalculatedPaceFromSeconds(exportTrainingArray[i].timeInSeconds, exportTrainingArray[i].km);
//         let moodText = exportTrainingArray[i].mood;
//         let tagsText = exportTrainingArray[i].tags;
//         let noteText = exportTrainingArray[i].note;
        
//         exportTrainingCSV += `${idText},${favoriteText},${dateText},${kmText},${timeText},${paceText},${moodText},${tagsText},${noteText}`;
//         exportTrainingCSV += "\n";
//     }

//     let exportLinkCSVElement = document.getElementById("export-csv-link");

//     const blobExel = new Blob([exportTrainingCSV], {
//     type: 'text/txt;charset=utf-8;' 
//     });

//     const urlExel = URL.createObjectURL(blobExel);

//     exportLinkCSVElement.href = urlExel;
// }
//document.getElementById("export-csv-link").addEventListener("click", exportTrainingCSV);
