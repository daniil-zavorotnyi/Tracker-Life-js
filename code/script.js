let trackingRunArray = [];

let filterStates = {
    tags: "all",
    mood: "all",
    search: null,
    favoritesOnly: false,
    sortType: null,
    sortDirection: null
};


//chart.js
let chartKm = null;
let chartMood = null;
let editingId = null;

loadFromStorage();

function saveToStorage(){
    localStorage.setItem("runs", JSON.stringify(trackingRunArray));
}

function loadFromStorage(){
    let data = localStorage.getItem("runs");
    if(data){
        trackingRunArray = JSON.parse(data);
    }   
}

function renderEmptyState(message) {
     document.getElementById("empty-state").innerHTML =
        `<p style="color:gray;">${message}</p>`;
    document.getElementById("statisticTable").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    // Удаляем графики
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

function renderTable(data){
    let result = document.getElementById("result");
    let sortIcon = filterStates.sortDirection == "asc" ? "<span style='font-size: 15px; color: #999999;'>▲</span>" : "<span style='font-size: 15px; color: #999999;'>▼</span>";

    if(filterStates.sortType == "favorite"){
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('timeInSeconds')">Время</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('pace')">Pace</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка</span></td>
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "date"){
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('timeInSeconds')">Время</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('pace')">Pace</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка</span></td>
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "km"){
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            <td class='not-selected-cursor'><span onclick="setSort('timeInSeconds')">Время</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('pace')">Pace</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка</span></td>
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "mood"){
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('timeInSeconds')">Время</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('pace')">Pace</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка</span></td>
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "tags"){
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('timeInSeconds')">Время</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('pace')">Pace</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка</span></td>
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "note"){
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('timeInSeconds')">Время</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('pace')">Pace</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "pace"){
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('timeInSeconds')">Время</span></td>
           <td class='not-selected-cursor'><span onclick="setSort('pace')">Pace`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка</span></td>
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "timeInSeconds"){
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж</span></td>
           <td class='not-selected-cursor'><span onclick="setSort('timeInSeconds')">Время`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            <td class='not-selected-cursor'><span onclick="setSort('pace')">Pace</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги</span></td>
           <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка</span></td>
            <td>Действия</td>
        </tr>`;
    }else {
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('timeInSeconds')">Время</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('pace')">Pace</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка</span></td>
            <td>Действия</td>
        </tr>`;
    }
    //<button onclick="clearSort()">×</button> ▼ ▲

    for (let i = 0; i < data.length; i++) {
        let ruseltTr = document.createElement("tr");
        let favoriteTd = document.createElement("td");
        let dateTd = document.createElement("td");
        let kmTd = document.createElement("td");
        let durationTd = document.createElement("td");
        let paceTd = document.createElement("td");
        let moodTd = document.createElement("td");
        let tagsTd = document.createElement("td");
        let noteTd = document.createElement("td");
        let actionDeleteTd = document.createElement("td");

        let actionDeleteButton = document.createElement("button");
        actionDeleteButton.textContent = "Удалить";
        actionDeleteButton.setAttribute("onclick", `deleteTraining(${data[i].id})`);
        actionDeleteButton.style.margin = "5px";

        let actionEditButton = document.createElement("button");
        actionEditButton.textContent = "Изменить";
        actionEditButton.setAttribute("onclick", `startEdit(${data[i].id})`);
        actionEditButton.style.margin = "5px";

        if(data[i].favorite){
            favoriteTd.textContent = "⭐";
        }else {
            favoriteTd.textContent = "☆";
        }
        
        favoriteTd.setAttribute("onclick", `toggleFavorite(${data[i].id})`);
        favoriteTd.setAttribute("class", `not-selected-cursor`);

        dateTd.textContent = data[i].date;
        kmTd.textContent = data[i].km;
        moodTd.textContent = data[i].mood;

        let time = getCalculatedTime(data[i].timeInSeconds);

        let hourCalculated = time.hours;
        let minuteCalculated = time.minutes;
        let secondCalculated = time.seconds;

        let minuteOutput = minuteCalculated < 10 ? "0" + minuteCalculated : minuteCalculated;
        let secondOutput = secondCalculated < 10 ? "0" + secondCalculated : secondCalculated;

        if(hourCalculated == 0){
            durationTd.textContent = `${minuteOutput}:${secondOutput}`;
        }else {
            durationTd.textContent = `${hourCalculated}:${minuteOutput}:${secondOutput}`;
        }

        paceTd.textContent = getCalculatedPaceFromSeconds(data[i].timeInSeconds, data[i].km);

        switch(data[i].mood){
            case 1:
                moodTd.style.backgroundColor = "red";
            break;
            case 2:
                moodTd.style.backgroundColor = "orange";
            break;
            case 3:
                moodTd.style.backgroundColor = "yellow";
            break;
            case 4:
                moodTd.style.backgroundColor = "greenyellow";
            break;
            case 5:
                moodTd.style.backgroundColor = "green";
            break;

        }

        switch(data[i].tags){
            case "long":
                tagsTd.textContent = "Длительная";
            break;
            case "interval":
                tagsTd.textContent = "Интервальная";
            break;
            case "tempo":
                tagsTd.textContent = "Темповая";
            break;
            case "easy":    
                tagsTd.textContent = "Легкий бег";
            break;
            case "another":
                tagsTd.textContent = "Другое";
            break;

        }
        
        noteTd.textContent = data[i].note !== "" ? data[i].note : "Опис. отсут.";

        ruseltTr.appendChild(favoriteTd);
        ruseltTr.appendChild(dateTd);
        ruseltTr.appendChild(kmTd);
        ruseltTr.appendChild(durationTd);
        ruseltTr.appendChild(paceTd);
        ruseltTr.appendChild(moodTd);
        ruseltTr.appendChild(tagsTd);
        ruseltTr.appendChild(noteTd);
        ruseltTr.appendChild(actionDeleteTd);
        actionDeleteTd.appendChild(actionDeleteButton);
        actionDeleteTd.appendChild(actionEditButton);

        result.appendChild(ruseltTr);
    }
}

function renderStats(data){
    let statisticKm = 0;
    let statisticAmountOfTraining = data.length;
    let statisticSumMood = 0;
    let statisticAvgMood = 0;
    let statisticSumSeconds = 0;
    let statisticAvgPace = 0;

    let ruseltStatisticTr = document.createElement("tr");
    let statisticKmTd = document.createElement("td");
    let statisticAmountOfTrainingTd = document.createElement("td");
    let statisticAvgMoodTd = document.createElement("td");
    let statisticAvgPaceTd = document.createElement("td");

    for (let i = 0; i < data.length; i++) {
        statisticKm += data[i].km;
        statisticSumMood += data[i].mood;
        statisticSumSeconds += data[i].timeInSeconds;
    }
    
    statisticAvgMood = data.length > 0 ? (statisticSumMood / data.length).toFixed(2) : 0;

    statisticAvgPace = getCalculatedPaceFromSeconds(statisticSumSeconds, statisticKm);
    
    let statisticTable = document.getElementById("statisticTable");
    statisticTable.innerHTML = `
        <tr id="statisticTr">
            <td>Количество тренеровок</td>
            <td>Всего км</td>
            <td>Средний pace</td>
            <td>Средние настроение</td>
        </tr>`;
    statisticKmTd.textContent = statisticKm;
    statisticAmountOfTrainingTd.textContent = statisticAmountOfTraining;
    statisticAvgMoodTd.textContent = statisticAvgMood;
    statisticAvgPaceTd.textContent = statisticAvgPace;
    ruseltStatisticTr.appendChild(statisticAmountOfTrainingTd);
    ruseltStatisticTr.appendChild(statisticKmTd);
    ruseltStatisticTr.appendChild(statisticAvgPaceTd);
    ruseltStatisticTr.appendChild(statisticAvgMoodTd);
    statisticTable.appendChild(ruseltStatisticTr);  
}

function renderCharts(data){
    let canvasKm = document.getElementById("chart-km");
    let contextKm = canvasKm.getContext("2d");
    let canvasMood = document.getElementById("chart-mood");
    let contextMood = canvasMood.getContext("2d");

    let xDataKm = [];
    let yDataKm = [];
    let xDataMood = [];
    let yDataMood = [];

    for(let i = 0; i < data.length; i++){
        xDataKm.push(data[i].date);
        yDataKm.push(data[i].km);
    }
    for(let i = 0; i < data.length; i++){
        xDataMood.push(data[i].date);
        yDataMood.push(data[i].mood);
    }

    if(chartKm) chartKm.destroy();
    if(chartMood) chartMood.destroy();

    let dataKm = {
        labels: xDataKm,
        datasets: [{
            label: "Километраж",
            data: yDataKm,
            tension: 0.3,
            fill: true,
            borderWidth: 2,
        }]
    };

    let dataMood = {
        labels: xDataMood,
        datasets: [{
            label: "Настроение",
            data: yDataMood,
            tension: 0.3,
            fill: true,
        }]
    };

    let configKm = {
        type: "line",
        data: dataKm,
        options: {
            plugins: {
                title: {
                    display: true,
                    text: 'График километража',
                }
            },
            scales: {
                y: {
                    min: 0
                }
            }
        }
    };

    let configMood = {
        type: "line",
        data: dataMood,
        options: {
            plugins: {
                title: {
                    display: true,
                    text: 'Настроение на пробежках',
                }
            },
            scales: {
                y: {
                    min: 1,
                    max: 5,
                }
            }
        }
    };

    chartKm = new Chart(contextKm, configKm);
    chartMood = new Chart(contextMood, configMood);
}

function renderApp(){
    let data = filterEngine();

    if (trackingRunArray.length == 0) {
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
    let fileteDiv = document.getElementById("filter-div");
    let dateInput = document.getElementById("date");
    let kmInput = document.getElementById("km");
    let moodInput = document.getElementById("mood");
    let noteInput = document.getElementById("note");
    let tagsInput = document.getElementById("tags");

    let durationHour = document.getElementById("duration-hour");
    let durationMinute = document.getElementById("duration-minute");
    let durationSecond = document.getElementById("duration-second");

    let timeSecondsResult = getCalculatedTimeInSeconds(durationHour.value, durationMinute.value, durationSecond.value);

    let errorOutputDate = document.querySelectorAll("p.error");
    errorOutputDate.forEach(error => error.remove());
    
    if(dateInput.value != '' && Number(kmInput.value) > 0 && tagsInput.value.trim() != '' && moodInput.value !== ""){
        trackingRunArray.push(
            {
            id: Date.now(),
            date: dateInput.value,
            timeInSeconds: timeSecondsResult,
            km: Number(kmInput.value),
            mood: Number(moodInput.value),
            note: noteInput.value,
            tags: tagsInput.value,
            favorite: false
            }
        );
        trackingRunArray.sort((a, b) => 
            new Date(a.date) - new Date(b.date)
        );

        saveToStorage();
        renderApp();
        
        dateInput.value = '';
        kmInput.value = '';
        moodInput.value = 1;
        noteInput.value = '';
        durationHour.value = 0;
        durationMinute.value = 0;
        durationSecond.value = 0;
    }else {
        let errorOutput = null;
        errorOutput = document.createElement("p");
        errorOutput.classList.add("error"); 
        let errorDiv = document.getElementById("error");
        errorOutput.style.color = "red";
        if(Number(kmInput.value) < 0){
            errorOutput.textContent = " Error: Впишы км больше 0!";
        }else {
            errorOutput.textContent = "Error: Впиши даные!";
        }
        errorDiv.appendChild(errorOutput);
    }
}

function deleteTraining(id){
    trackingRunArray = trackingRunArray.filter((item) => item.id !== id);
    saveToStorage();
    renderApp();
}

function startEdit(id){
    const userInput = document.getElementById("user-input");
    
    const training = trackingRunArray.find(item => item.id === id);
    if (!training) return;

    editingId = id;

    userInput.innerHTML = `<div id="user-input">
                <div id="add-training" class="div-center">
                    <p>Дата: <input type="date" id="edit-date"></p>
                    <p>
                        Длительность: 
                        <input type="text" id="edit-duration-hour" oninput="calculatePace('edit-duration-hour', 'edit-duration-minute', 'edit-duration-second', 'edit-km', 'edit-pace-output')" maxlength="3" style="width: 25px;" value="0" >:<input type="text" id="edit-duration-minute" oninput="calculatePace('edit-duration-hour', 'edit-duration-minute', 'edit-duration-second', 'edit-km', 'edit-pace-output')" maxlength="2" style="width: 15px;" value="0">:<input type="text" id="edit-duration-second" oninput="calculatePace('edit-duration-hour', 'edit-duration-minute', 'edit-duration-second', 'edit-km', 'edit-pace-output')" maxlength="2" style="width: 15px;" value="0"> (ччч : мм : сс)
                    </p>
                    <p>Километраж: <input type="number" id="edit-km" placeholder="км" oninput="calculatePace('edit-duration-hour', 'edit-duration-minute', 'edit-duration-second', 'edit-km', 'edit-pace-output')"></p>
                    <p>Pace: <span id="edit-pace-output"> - мин/км</span></p>
                    <p>
                        Настроение/Качество:
                        <select id="edit-mood">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>
                    </p>
                    <p>
                        Теги:
                        <select id="edit-tags">
                            <option value="long">Длительная</option>
                            <option value="interval">Интервалы</option>
                            <option value="tempo">Темповая</option>
                            <option value="easy">Легкий бег</option>
                            <option value="another">Другое</option>
                        </select>
                    </p>
                    <p>Заметка: <input type="text" id="edit-note" required placeholder="заметка"></p>
                    <button onclick="cancelEdit()">Отмена</button>
                    <button onclick="saveEdit()">Сохранить тренеровку</button>
                </div>
            </div>`;
    let dateEditInput = document.getElementById("edit-date");
    let kmEditInput = document.getElementById("edit-km");
    let moodEditInput = document.getElementById("edit-mood");
    let noteEditInput = document.getElementById("edit-note");
    let tagsEditInput = document.getElementById("edit-tags");
    let durationHourEditInput = document.getElementById("edit-duration-hour");
    let durationMinuteEditInput = document.getElementById("edit-duration-minute");
    let durationSecondEditInput = document.getElementById("edit-duration-second");
    let paceEditSpan = document.getElementById("edit-pace-output");

    dateEditInput.value = training.date;
    kmEditInput.value = training.km;
    moodEditInput.value = training.mood;
    noteEditInput.value = training.note;
    tagsEditInput.value = training.tags;

    let time = getCalculatedTime(training.timeInSeconds);

    durationHourEditInput.value = time.hours;
    durationMinuteEditInput.value = time.minutes;
    durationSecondEditInput.value = time.seconds;
}

function saveEdit(){
    const userInput = document.getElementById("user-input");
    
    const training = trackingRunArray.find(item => item.id === editingId);
    if (!training) return;

    let dateEditInput = document.getElementById("edit-date");
    let kmEditInput = document.getElementById("edit-km");
    let moodEditInput = document.getElementById("edit-mood");
    let noteEditInput = document.getElementById("edit-note");
    let tagsEditInput = document.getElementById("edit-tags");
    
    let durationHourInput = document.getElementById("edit-duration-hour");
    let durationMinuteInput = document.getElementById("edit-duration-minute");
    let durationSecondInput = document.getElementById("edit-duration-second");

    let timeSecondsResult = getCalculatedTimeInSeconds(Number(durationHourInput.value), Number(durationMinuteInput.value), Number(durationSecondInput.value));

    let errorOutputDate = document.querySelectorAll("p.error");
    errorOutputDate.forEach(error => error.remove());

    if(dateEditInput.value != '' && Number(kmEditInput.value) > 0 && tagsEditInput.value != '' && moodEditInput.value !== ""){
        training.date = dateEditInput.value;
        training.km = Number(kmEditInput.value);
        training.mood = Number(moodEditInput.value);
        training.note = noteEditInput.value;
        training.tags = tagsEditInput.value;
        training.timeInSeconds = timeSecondsResult;

        saveToStorage();
        renderApp();
        editingId = null;

        userInput.innerHTML = `<div id="add-training" class="div-center">
                    <p>Дата: <input type="date" id="date"></p>
                    <p>
                        Длительность: 
                        <input type="text" id="duration-hour" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')" maxlength="3" style="width: 25px;" value="0" >:<input type="text" id="duration-minute" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')" maxlength="2" style="width: 15px;" value="0">:<input type="text" id="duration-second" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')" maxlength="2" style="width: 15px;" value="0"> (ччч : мм : сс)
                    </p>
                    <p>Километраж: <input type="number" id="km" placeholder="км" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')"></p>
                    <p>Pace: <span id="pace-output"> - мин/км</span></p>
                    <p>
                        Настроение/Качество:
                        <select id="mood">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>
                    </p>
                    <p>
                        Теги:
                        <select id="tags">
                            <option value="long">Длительная</option>
                            <option value="interval">Интервалы</option>
                            <option value="tempo">Темповая</option>
                            <option value="easy">Легкий бег</option>
                            <option value="another">Другое</option>
                        </select>
                    </p>
                    <p>Заметка: <input type="text" id="note" required placeholder="заметка"></p>
                    <button onclick="addTraining()">Добавить тренеровку</button>
                </div>`;
    }else {
        let errorOutput = null;
        errorOutput = document.createElement("p");
        errorOutput.classList.add("error"); 
        let errorDiv = document.getElementById("error");
        errorOutput.style.color = "red";
        if(Number(kmEditInput.value) < 0){
            errorOutput.textContent = " Error: Впишы км больше 0!";
        }else {
            errorOutput.textContent = "Error: Впиши даные!";
        }
        errorDiv.appendChild(errorOutput);
    }
}

function cancelEdit(){
    const userInput = document.getElementById("user-input");
     userInput.innerHTML = `<div id="add-training" class="div-center">
                    <p>Дата: <input type="date" id="date"></p>
                    <p>
                        Длительность: 
                        <input type="text" id="duration-hour" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')" maxlength="3" style="width: 25px;" value="0" >:<input type="text" id="duration-minute" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')" maxlength="2" style="width: 15px;" value="0">:<input type="text" id="duration-second" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')" maxlength="2" style="width: 15px;" value="0"> (ччч : мм : сс)
                    </p>
                    <p>Километраж: <input type="number" id="km" placeholder="км" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')"></p>
                    <p>Pace: <span id="pace-output"> - мин/км</span></p>
                    <p>
                        Настроение/Качество:
                        <select id="mood">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>
                    </p>
                    <p>
                        Теги:
                        <select id="tags">
                            <option value="long">Длительная</option>
                            <option value="interval">Интервалы</option>
                            <option value="tempo">Темповая</option>
                            <option value="easy">Легкий бег</option>
                            <option value="another">Другое</option>
                        </select>
                    </p>
                    <p>Заметка: <input type="text" id="note" required placeholder="заметка"></p>
                    <button onclick="addTraining()">Добавить тренеровку</button>
                </div>`;
    editingId = null;
}

function setFilter(){
    filterStates.tags = document.getElementById("filter-tags").value;
    filterStates.mood = document.getElementById("filter-mood").value;
    filterStates.favoritesOnly = document.getElementById("favorite-button").checked;
    renderApp();
}

function setSort(type){
    if(filterStates.sortDirection == null || filterStates.sortType != type){
        filterStates.sortDirection = "asc";
    }else if(filterStates.sortDirection == "asc") {
        filterStates.sortDirection = "desc";
    }else if(filterStates.sortDirection == "desc"){
        filterStates.sortDirection = "asc" ;
    }

    filterStates.sortType = type;

    renderApp();
    
    console.log(filterStates.sortType + " dir: " + filterStates.sortDirection);
}

function clearSort(){
    filterStates.sortType = null;
    filterStates.sortDirection = null;
    console.log(filterStates.sortType);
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

const typeOfRun = {
    long: "Длительная",
    interval: "Интервалы",
    tempo: "Темповая",
    easy: "Легкий бег",
    another: "Другое"
};

const runSearchIndex = Object.entries(typeOfRun).flatMap(
    ([key, value]) => [key, value.toLowerCase()]
);

function normalizeSearch(input){
    return input?.trim().toLowerCase() || "";
}

function setSearch(){
    filterStates.search = normalizeSearch(
        document.getElementById("search-text").value
    );

    renderApp();
}

function toggleFavorite(toggleId) {
    const favoriteObj = trackingRunArray.find(item => item.id === toggleId);
    if (!favoriteObj) return;

    favoriteObj.favorite = !favoriteObj.favorite;

    saveToStorage();
    renderApp();
    editingId = null;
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
    const search = normalizeSearch(filterStates.search);

    let trackingRunArrayFiltred = trackingRunArray.filter(item => {

        const tagText = (typeOfRun[item.tags] || "").toLowerCase();

        const searchCheck =
            !search ||
            String(item.km).includes(search) ||
            item.tags.includes(search) ||
            tagText.includes(search) ||
            String(item.mood).includes(search) ||
            item.date.toLowerCase().includes(search) ||
            item.note.toLowerCase().includes(search);

        const tagCheck =
            filterStates.tags === "all" ||
            item.tags === filterStates.tags;

        const moodCheck =
            filterStates.mood === "all" ||
            item.mood === Number(filterStates.mood);

        const favoriteCheck =
            !filterStates.favoritesOnly ||
            item.favorite;

        return searchCheck && tagCheck && moodCheck && favoriteCheck;
    });    

    
    /*Моя версия
    if(filterStates.sortType == "km" && filterStates.sortDirection == "asc"){
        trackingRunArrayFiltred.sort((a, b) => a.km - b.km);
    }else if(filterStates.sortType == "km" && filterStates.sortDirection == "desc"){
        trackingRunArrayFiltred.sort((a, b) => b.km - a.km);
    }
    
    else if(filterStates.sortType == "favorite" && filterStates.sortDirection == "desc"){
        trackingRunArrayFiltred.sort((a, b) => a.favorite - b.favorite);
    }else if(filterStates.sortType == "favorite" && filterStates.sortDirection == "asc"){
        trackingRunArrayFiltred.sort((a, b) => b.favorite - a.favorite);
    }
    
    else if(filterStates.sortType == "date" && filterStates.sortDirection == "asc"){
        trackingRunArrayFiltred.sort((a, b) => new Date(a.date) - new Date(b.date));
    }else if(filterStates.sortType == "date" && filterStates.sortDirection == "desc"){
        trackingRunArrayFiltred.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    
    else if(filterStates.sortType == "mood" && filterStates.sortDirection == "asc"){
        trackingRunArrayFiltred.sort((a, b) => a.mood - b.mood);
    }else if(filterStates.sortType == "mood" && filterStates.sortDirection == "desc"){
        trackingRunArrayFiltred.sort((a, b) => b.mood - a.mood);
    }

    else if(filterStates.sortType == "tags" && filterStates.sortDirection == "asc"){
        trackingRunArrayFiltred.sort((a, b) => {
            let tagsSortA = "";
            let tagsSortB = "";
            tagsSortA = typeOfRun[a.tags];
            tagsSortB = typeOfRun[b.tags];
            
            let result = 0;
            if(tagsSortA > tagsSortB){
                result = 1;
                console.log(a.tags > b.tags);
            }else if(tagsSortA < tagsSortB){
                result = -1;
                console.log(tagsSortA < tagsSortB);
            }
           return result;
        });
    }else if(filterStates.sortType == "tags" && filterStates.sortDirection == "desc"){
        trackingRunArrayFiltred.sort((a, b) => {
            let tagsSortA = "";
            let tagsSortB = "";
            tagsSortA = typeOfRun[a.tags];
            tagsSortB = typeOfRun[b.tags];
            let result = 0;
            if(tagsSortA < tagsSortB){
                result = 1;
            }else if(tagsSortA > tagsSortB){
                result = -1;
            }
           return result;
        });
    }

    else if(filterStates.sortType == "note" && filterStates.sortDirection == "asc"){
        trackingRunArrayFiltred.sort((a, b) => a.km - b.km);
    }else if(filterStates.sortType == "note" && filterStates.sortDirection == "desc"){
        trackingRunArrayFiltred.sort((a, b) => b.km - a.km);
    }
        */
    return getSort(trackingRunArrayFiltred, filterStates.sortType, filterStates.sortDirection);
}

function exportTrainingJSON(){
    let exportTrainingArray = JSON.stringify(trackingRunArray);
    let exportLinkJSONElement = document.getElementById("export-json-link");

    const blob = new Blob([exportTrainingArray], {
    type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    exportLinkJSONElement.href = url;
}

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

function initEventListeners(){//законьчить потом!!!!
    let importFile = document.getElementById("file-import")
    document.getElementById("add-training-button").addEventListener("click", addTraining);
    document.getElementById("filter-button").addEventListener("click", setFilter);
    document.getElementById("search-text").addEventListener("input", setSearch);
    document.getElementById("search-text").addEventListener("change", setSearch);
    ["duration-hour", "duration-minute", "duration-second", "km"].forEach(id => {
        document.getElementById(id).addEventListener("input", () => {
            calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output');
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
            for (let j = 0; j < trackingRunArray.length; j++) {
                if(importFileArray[i].id == trackingRunArray[j].id){
                    isId = true;
                    break;
                }
            }
            if(!isId){
                trackingRunArray.push(importFileArray[i]);
            }
        }
        renderApp();
        saveToStorage();
    });
});
}

initEventListeners();
renderApp();

