# Оглавления

1. [22.05.26](#day22-05-26)
2. [29.05.26](#day29-05-26)
3. [31.05.26](#day31-05-26)
4. [02.05.26](#day02-06-26)
5. [03.05.26](#day03-06-26)
6. [04.05.26](#day04-06-26)
7. [05.05.26](#day05-06-26)
8. [06.05.26](#day06-06-26)
9. [07.05.26](#day07-06-26)

# Сделал 22.05.26 <a name="day22-05-26"></a>

``` js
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
function filterEngine(){
    const search = normalizeSearch(filterStates.search);
    return trackingRunArray.filter(item => {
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
        return searchCheck && tagCheck && moodCheck;
    });
}

//в renderApp()
let data = filterEngine();

``` 

# Сделал 29.05.26 <a name="day29-05-26"></a>

**Суть дня:**

- Сделал кнопки избраное для тренеровки 
- Фильтрацию по избраному
- и css немного


## index.html
---


``` html 
<div id="favorite-div">
    Favorite:
    <input type="checkbox" id="favorite-button">
</div>
``` 
## script.js
---

<p style="font-size: 25px;" id="p1">Приписание в favoritesOnly состояние чекбокса</p>

``` js 
filterStates.favoritesOnly = document.getElementById("favorite-button").checked;
``` 
###
<p style="font-size: 25px;">Добавил const favoriteCheck для проверки фильтрации</p>

``` js 
const favoriteCheck =
    !filterStates.favoritesOnly ||
    item.favorite   

return searchCheck && tagCheck && moodCheck && favoriteCheck;
``` 

###
<p style="font-size: 25px;">В renderTable(data) сделал новая калонка избраное и изминения состояние</p>

``` js 
result.innerHTML = `
    <tr>
        <td>Избр.</td> <- Добавил
        <td>Дата</td>
        <td>Километраж</td>
        <td>Настроение</td>
        <td>Теги</td>
        <td>Заметка</td>
        <td>Действия</td>
    </tr>`;

let favoriteTd = document.createElement("td");
if(data[i].favorite){
    favoriteTd.textContent = "⭐";
}else {
    favoriteTd.textContent = "☆";
}

favoriteTd.setAttribute("onclick", `toggleFavorite(${data[i].id})`);
favoriteTd.setAttribute("class", `favoriteToggle`);

ruseltTr.appendChild(favoriteTd);
```

###
<p style="font-size: 25px;">В addTraining() добавил favorite</p>

``` js
trackingRunArray.push(
    {
        ...
        favorite: false
    }
);
``` 

###
<p style="font-size: 25px;">Новая функция toggleFavorite(toggleId)</p>

``` js
function toggleFavorite(toggleId) {
    const favoriteObj = trackingRunArray.find(item => item.id === toggleId);
    if (!favoriteObj) return;

    favoriteObj.favorite = !favoriteObj.favorite;

    saveToStorage();
    renderApp();
    editingId = null;
}
``` 

## style.css
---
``` css 
background-color: rgb(237, 237, 237);
box-shadow: 0 4px 10px rgba(0,0,0,0.05); 
border-radius: 25px; 
``` 

# Сделал 31.05.26 <a name="day31-05-26"></a>

**Суть дня:**

- Сделал кнопки для сортировки на asc и desc
- фильтровка под сортировку
- и css немного


## index.html
---


``` html 
Нечего
``` 
## script.js
---

<p style="font-size: 25px;">Сделал покачто только для км сортировку массива и trackingRunArray.filter() приписал к переменой</p>

``` js 
    let trackingRunArrayFiltred = trackingRunArray.filter(item => {
        ...
    });    

    if(filterStates.sortType == "km" && filterStates.sortDirection == "asc"){
        trackingRunArrayFiltred.sort((a, b) => a.km - b.km);
    }else if(filterStates.sortType == "km" && filterStates.sortDirection == "desc"){
        trackingRunArrayFiltred.sort((a, b) => b.km - a.km);
    }

    return trackingRunArrayFiltred;
``` 
###
<p style="font-size: 25px;">Новая функцыя которая меняет состояние сортировки</p>

``` js 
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
``` 

###
<p style="font-size: 25px;">В renderTable(data) сделал onclick="setSort('date')" и класс class='not-selected-cursor' при нажатие менет состовние сортировки</p>

``` js 
result.innerHTML = `
        <tr>
            <td onclick="setSort('favorite')" class='not-selected-cursor'>Избр.</td>
            <td onclick="setSort('date')" class='not-selected-cursor'>Дата</td>
            <td onclick="setSort('km')" class='not-selected-cursor'>Километраж</td>
            <td onclick="setSort('mood')" class='not-selected-cursor'>Настроение</td>
            <td onclick="setSort('tags')" class='not-selected-cursor'>Теги</td>
            <td onclick="setSort('note')" class='not-selected-cursor'>Заметка</td>
            <td>Действия</td>
        </tr>`;
```

###
<p style="font-size: 25px;">В filterStates добавил новое свойство sortType и sortDirection</p>

``` js
let filterStates = {
    ...
    sortType: null,
    sortDirection: null
};

``` 

## style.css
---
``` css 
.not-selected-cursor {
    cursor: pointer;
    user-select: none;
}
``` 

# Сделал 02.06.26 <a name="day02-06-26"></a>

**Суть дня:**

- Сортировку дял каждой калоник кроме tags и note

## index.html
---

``` html 
Нечего
``` 
## script.js
---

<p style="font-size: 25px;">Сделал сортировку не только для km ASC и DESC</p>

``` js 
function filterEngine(){
    ...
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
    ...
}
``` 

## style.css
---
``` css 
Нечего
``` 

# Сделал 03.06.26 <a name="day03-06-26"></a>

**Суть дня:**

- Сортировкочный алгоритм универсальный для каждой калонки
- Меньше кода и более профисиональние версия 

## index.html
---

``` html 
Нечего
``` 
## script.js
---
<p style="font-size: 25px;">Версия 1: много if и для каждой калонки и для asc и desc надо отдельный if -> это не удобно + много кода(вчера) </p>

``` js 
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
``` 

<p style="font-size: 25px;">Версия 2: меньше код, универсально даже если я добавлю новую калонку и надо if только для приброзования типов на int чтобы можно было сделать сортировку а asc и desc в конце и тогда тько так функция .sort() или +result или -result (сегодня)</p>

``` js 
trackingRunArrayFiltred.sort((a, b) => { 
        let result = 0;
        let aValue = a[filterStates.sortType];
        let bValue = b[filterStates.sortType];

        if(filterStates.sortType == "date"){
            aValue = new Date(aValue);
            bValue = new Date(bValue);
        }

        if(filterStates.sortType == "tags"){
            aValue = typeOfRun[a.tags];
            bValue = typeOfRun[b.tags];
        }

        if(filterStates.sortType == "favorite"){
            aValue = a.favorite ? 1 : 0;
            bValue = b.favorite ? 1 : 0;
        }

        if(filterStates.sortType == "note"){
            if(!Number.isNaN(parseInt(aValue)) && !Number.isNaN(parseInt(bValue))){
                aValue = parseInt(aValue);
                bValue = parseInt(bValue);
            }
        }
        
        if(typeof aValue === "number" || filterStates.sortType == "date"){
            result = aValue - bValue;
        }else if(typeof aValue === "string"){
            result = aValue.localeCompare(bValue);
        }

        return filterStates.sortDirection == "asc" ? result : -result;
    });
``` 

<p style="font-size: 25px;">Новая фйнкция которая чистит свойства обекта и тогда очишает сортировку</p>

``` js 
function clearSort(){
    filterStates.sortType = null;
    filterStates.sortDirection = null;
    console.log(filterStates.sortType);
    renderApp();
}
``` 

<p style="font-size: 25px;">Сделал перемуную для стрелочки и доя каждого sortType сделал if где я менял шапку и добавлял стрелочку и кнопку очистки сортировки</p>

``` js 
let sortIcon = filterStates.sortDirection == "asc" ? "<span style='font-size: 15px; color: #999999;'>▲</span>" : "<span style='font-size: 15px; color: #999999;'>▼</span>";

    if(filterStates.sortType == "favorite"){
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            ...
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "date"){
        result.innerHTML = `
        <tr>
            ...
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            ...
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "km"){
        result.innerHTML = `
        <tr>
            ...
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            ...
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "mood"){
        result.innerHTML = `
        <tr>
            ...
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            ...
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "tags"){
        result.innerHTML = `
        <tr>
            ...
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            ...
            <td>Действия</td>
        </tr>`;
    }else if(filterStates.sortType == "note"){
        result.innerHTML = `
        <tr>
            ...
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка`+ sortIcon + `</span><button onclick="clearSort()">×</button></td>
            <td>Действия</td>
        </tr>`;
    }else {
        result.innerHTML = `
        <tr>
            <td class='not-selected-cursor'><span onclick="setSort('favorite')">Избр.</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('date')">Дата</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('km')">Километраж</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('mood')">Настроение</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('tags')">Теги</span></td>
            <td class='not-selected-cursor'><span onclick="setSort('note')">Заметка</span></td>
            <td>Действия</td>
        </tr>`;
    }
``` 
## style.css
---
``` css 
Нечего
``` 

# Сделал 04.06.26 <a name="day04-06-26"></a>

**Суть дня:**

- Добавил поле с длительности тренеровки 
- Разсчет pace при вводе длительности или км
- Вывод в таблицу времени и pace но без сортировки

## index.html
---

``` html 
<p>
    Длительность: 
    <input type="text" id="duration-hour" oninput="calculatePace()" maxlength="3" style="width: 25px;" value="0" >:<input type="text" id="duration-minute" oninput="calculatePace()" maxlength="2" style="width: 15px;" value="0">:<input type="text" id="duration-second" oninput="calculatePace()" maxlength="2" style="width: 15px;" value="0"> (ччч : мм : сс)
</p>
<p>Километраж: <input type="number" id="km" placeholder="км" oninput="calculatePace()"></p>
<p>Pace: <span id="pace-output"> - мин/км</span></p>

```

## script.js
---
<p style="font-size: 25px;">Добавил функцию которая счетает pace и потом возрашает текст в виде xx:xx</p>

``` js 
function calculatePace(){
    let durationHour = document.getElementById("duration-hour");
    let durationMinute = document.getElementById("duration-minute");
    let durationSecond = document.getElementById("duration-second");
    let paceOutput = document.getElementById("pace-output");
    let km = document.getElementById("km");

    let timeSecondsResult = parseInt(Number(durationSecond.value) + (Number(durationMinute.value) * 60) + (Number(durationHour.value) * 60 * 60));

    let paceCalculated = timeSecondsResult / Number(km.value);
    let paceCalculatedMinute = parseInt(paceCalculated / 60);
    let paceCalculatedSeconds = parseInt(paceCalculated % 60);

    let paceString = `${paceCalculatedMinute}:${paceCalculatedSeconds < 10 ? "0" + paceCalculatedSeconds : paceCalculatedSeconds}`;

    if((Number(durationHour.value) != 0 || Number(durationMinute.value) != 0 || Number(durationSecond.value) != 0) && Number(km.value) > 0){
        paceOutput.innerHTML = `${paceString} мин/км`;
    }else {
        paceOutput.innerHTML = ` - мин/км`;
    }

   return `${paceCalculatedMinute}:${paceCalculatedSeconds < 10 ? "0" + paceCalculatedSeconds : paceCalculatedSeconds}`;
}
``` 

<p style="font-size: 25px;">Рендер шапки таблици и вывод в таблицу даних с новыми колонками время и pace </p>

``` js 
// шапка
else {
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

...

let durationTd = document.createElement("td");
let paceTd = document.createElement("td");

...

let hourCalculated = parseInt(data[i].timeInSeconds / 3600);
let minuteCalculated = parseInt((data[i].timeInSeconds % 3600) / 60);
let secondCalculated = parseInt(data[i].timeInSeconds % 60);

let minuteOutput = minuteCalculated < 10 ? "0" + minuteCalculated : minuteCalculated;
let secondOutput = secondCalculated < 10 ? "0" + secondCalculated : secondCalculated;

if(hourCalculated == 0){
    durationTd.textContent = `${minuteOutput}:${secondOutput}`;
}else {
    durationTd.textContent = `${hourCalculated}:${minuteOutput}:${secondOutput}`;
}

let paceCalculated = data[i].timeInSeconds / data[i].km;
let paceCalculatedMinute = parseInt(paceCalculated / 60);
let paceCalculatedSeconds = parseInt(paceCalculated % 60);
let paceString = `${paceCalculatedMinute}:${paceCalculatedSeconds < 10 ? "0" + paceCalculatedSeconds : paceCalculatedSeconds}`;
paceTd.textContent = paceString;

...

ruseltTr.appendChild(durationTd);
ruseltTr.appendChild(paceTd);
``` 

<p style="font-size: 25px;">С input брал часы и минут и сек и менял на секунды и сохранял их в маcсив trackingRunArray.timeInSeconds
</p>

``` js 
let durationHour = document.getElementById("duration-hour");
let durationMinute = document.getElementById("duration-minute");
let durationSecond = document.getElementById("duration-second");
let timeSecondsResult = Number(durationSecond.value) + (Number(durationMinute.value) * 60) + (Number(durationHour.value) * 60 * 60);

...

trackingRunArray.push(
    {
    ...
    timeInSeconds: timeSecondsResult,
    ...
    }
);
``` 
## style.css
---
``` css 
Нечего
``` 


# Сделал 05.06.26 <a name="day05-06-26"></a>

**Суть дня:**

- Добавил функции которые счетают и возрашают pace или время в конкретном виде для удобста, чтобы не счетать постояно или не копипастить
- Разсчет времени с секунд на час, мин, сек и на оборот
- Рефакторин и чистей код и в одном мести и отуда использывать
- Универсальные функции

## index.html
---

``` html 
<p>
   <p>
        Длительность: 
        <input type="text" id="duration-hour" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')" maxlength="3" style="width: 25px;" value="0" >:<input type="text" id="duration-minute" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')" maxlength="2" style="width: 15px;" value="0">:<input type="text" id="duration-second" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')" maxlength="2" style="width: 15px;" value="0"> (ччч : мм : сс)
    </p>
    <p>Километраж: <input type="number" id="km" placeholder="км" oninput="calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output')"></p>
    <p>Pace: <span id="pace-output"> - мин/км</span></p>
```

## script.js
---
<p style="font-size: 25px;">Изменил функцию добавил параметры и pace счетаеться в getCalculatedPace и виписывает в конкретный input в который мы передали как агрумент</p>

``` js 
function calculatePace(durationHourInputId, durationMinuteInputId, durationSecondInputId, kmInputId, paceOutputId){
    let durationHourInput = document.getElementById(durationHourInputId);
    let durationMinuteInput = document.getElementById(durationMinuteInputId);
    let durationSecondInput = document.getElementById(durationSecondInputId);
    let kmInput = document.getElementById(kmInputId);

    let paceOutput = document.getElementById(paceOutputId);

    paceOutput.innerHTML = getCalculatedPace(durationHourInput.value, durationMinuteInput.value, durationSecondInput.value, kmInput.value);
}
``` 

<p style="font-size: 25px;">Добавил функцию getCalculatedPace имеет параметры и не менят нечего только возрашает pace виде тектса</p>

``` js 
function getCalculatedPace(durationHour, durationMinute, durationSecond, km){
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

``` 

<p style="font-size: 25px;">Добавил функцию getCalculatedTime принемает секунды и счетает часы, минуты и секнды возрашает обект в с ними</p>

``` js 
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
``` 

<p style="font-size: 25px;">Добавил функцию getCalculatedTimeInSeconds часы, минуты и секунды возрашает секунды виде числа</p>

``` js 
function getCalculatedTimeInSeconds(hours, minutes, seconds){
    return Number(seconds) + (Number(minutes) * 60) + (Number(hours) * 60 * 60);
}
```     

<p style="font-size: 25px;">Изменил user-input туда куда вписывает поля на новое startEdit и вписывает занчения из масива при редактирования и также в saveEdit измаени user-input чтобы возрашала на стандартный вид</p>

``` js 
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

let durationMinuteEditInput = document.getElementById("edit-duration-minute");
let durationSecondEditInput = document.getElementById("edit-duration-second");
let paceEditSpan = document.getElementById("edit-pace-output");

let time = getCalculatedTime(training.timeInSeconds);

durationHourEditInput.value = time.hours;
durationMinuteEditInput.value = time.minutes;
durationSecondEditInput.value = time.seconds;

/// Ну и saveEdit() добавил чтобы изменияла в обычном масиве время и подшет секунд с помаошю функии а не кода


let timeSecondsResult = getCalculatedTimeInSeconds(Number(durationHourInput.value), Number(durationMinuteInput.value), Number(durationSecondInput.value));

``` 
## style.css
---
``` css 
Нечего
``` 


# Сделал 06.06.26 <a name="day06-06-26"></a>

**Суть дня:**

- Сортировку по pace 
- Средние значение pace всех тренеровок
- Экспорт файла .json с массивом всех тренеровок

## index.html
---

``` html 
<div id="user-manipulation">
    <a href="" download="training.json" id="export-link" onclick="exportTrainingJSON()">Экспорт</a><a>Импорт</a>
</div>
```
## script.js
---
<p style="font-size: 25px;">Разделил функцию  getCalculatedPace на getCalculatedPaceFromTime() - для времени h:m:s И getCalculatedPaceFromSeconds() - и для секунд</p>

``` js 
function getCalculatedPaceFromTime(durationHour, durationMinute, durationSecond, km){
      ...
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
``` 

<p style="font-size: 25px;">Сделал сортировку и для pace</p>

``` js 
if(filterStates.sortType == "pace"){ 
    let paceA = a.timeInSeconds / a.km;
    let paceB = b.timeInSeconds / b.k   

    result = paceA - paceB;
}
``` 

<p style="font-size: 25px;">Сделал в статистеке поле с среднем pace</p>

``` js 
let statisticSumSeconds = 0;
let statisticAvgPace = 0;

for (let i = 0; i < data.length; i++) {
    ...
    statisticSumSeconds += data[i].timeInSeconds;
} 

statisticAvgPace = getCalculatedPaceFromSeconds(statisticSumSeconds, statisticKm);

statisticTable.innerHTML = `
    <tr id="statisticTr">
        <td>Количество тренеровок</td>
        <td>Всего км</td>
        <td>Средний pace</td>
        <td>Средние настроение</td>
    </tr>`;

statisticAvgPaceTd.textContent = statisticAvgPace;

ruseltStatisticTr.appendChild(statisticAvgPaceTd);
``` 

<p style="font-size: 25px;">Сделал экспорт файла .json при нажатие на ссылку создает в памети файл, а потом оттуда скачевает</p>

``` html 
<a href="" download="training.json" id="export-link" onclick="exportTrainingJSON()">Экспорт</a><a>Импорт</a>
```

``` js 
function exportTrainingJSON(){
    let exportTrainingArray = JSON.stringify(trackingRunArray);
    let exportLinkElement = document.getElementById("export-link");

    const blob = new Blob([exportTrainingArray], {
    type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    exportLinkElement.href = url;
}
```     

## style.css
---
``` css 
Нечего
``` 

# Сделал 07.06.26 <a name="day07-06-26"></a>

**Суть дня:**

- Импорт тренеровок котрые добовляють если они новые и таких же нету с файла .json
- Экспорт файла .csv для exel
- Но не получилось правильно, но зато потренеровал форматирования с массива на файл определьоный и скачивания другого типа файла
- знаю как форматировать файл с массива и любой файл даже txt например чтобы был
## index.html
---

``` html 
<div id="user-manipulation">
    <a href="" download="trainingJSON.json" id="export-json-link" onclick="exportTrainingJSON()" style="margin-right: 20px;">Экспорт JSON</a> <a href="#" download="trainingExel.csv" id="export-csv-link" onclick="exportTrainingCSV()" style="margin-right: 20px;">Экспорт .txt</a><span>Импорт <input type="file" id="file-import"></span>
</div>
```
## script.js
---

<p style="font-size: 25px;">Импорт .json с тренеровками до массива trackingRunArray и если уже такая есть то не добавляет</p>

``` js 
let importFile = document.getElementById("file-import")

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
``` 

<p style="font-size: 25px;">Сделал функию для любого файла для скачки можно csv или txt или любой</p>

``` js 
function exportTrainingCSV(){
    let exportTrainingArray = trackingRunArray;

    let exportTrainingCSV = `id,favorite,date,km,time,pace,mood,tags,note\n`;

    for (let i = 0; i < exportTrainingArray.length; i++) {
        let idText = exportTrainingArray[i].id;
        let favoriteText = exportTrainingArray[i].favorite ? "yes": "no" ;
        let dateText = exportTrainingArray[i].date;
        let kmText = exportTrainingArray[i].km;

        let timeText;

        let time = getCalculatedTime(exportTrainingArray[i].timeInSeconds);

        let hourCalculated = time.hours;
        let minuteCalculated = time.minutes;
        let secondCalculated = time.seconds;

        let minuteOutput = minuteCalculated < 10 ? "0" + minuteCalculated : minuteCalculated;
        let secondOutput = secondCalculated < 10 ? "0" + secondCalculated : secondCalculated;

        if(hourCalculated == 0){
            timeText = `${minuteOutput}:${secondOutput}`;
        }else {
            timeText = `${hourCalculated}:${minuteOutput}:${secondOutput}`;
        }
        let paceText = getCalculatedPaceFromSeconds(exportTrainingArray[i].timeInSeconds, exportTrainingArray[i].km);
        let moodText = exportTrainingArray[i].mood;
        let tagsText = exportTrainingArray[i].tags;
        let noteText = exportTrainingArray[i].note;
        
        exportTrainingCSV += `${idText},${favoriteText},${dateText},${kmText},${timeText},${paceText},${moodText},${tagsText},${noteText}`;
        exportTrainingCSV += "\n";
    }

    let exportLinkCSVElement = document.getElementById("export-csv-link");

    const blobExel = new Blob([exportTrainingCSV], {
    type: 'text/txt;charset=utf-8;' 
    });

    const urlExel = URL.createObjectURL(blobExel);

    exportLinkCSVElement.href = urlExel;
}
```  

## style.css
---
``` css 
Нечего
``` 