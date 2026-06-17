import states from "./state.js";
 
export function startEdit(id){
    states.editingId = id;

    const training = states.trackingRunArray.find(item => item.id === id);
    if (!training) return;

    showEditForm();

    const editData = getEditInputs();
    fillEditInputs(editData, training);
}

export function showEditForm(){
    const userInput = document.getElementById("user-input");
    userInput.innerHTML = `<div id="user-input">
                <div id="add-training" class="div-center">
                    <p>Дата: <input type="date" id="edit-date"></p>
                    <p>
                        Длительность: 
                        <input type="text" id="edit-duration-hour" maxlength="3" style="width: 25px;" value="0" >:<input type="text" id="edit-duration-minute" maxlength="2" style="width: 15px;" value="0">:<input type="text" id="edit-duration-second" maxlength="2" style="width: 15px;" value="0"> (ччч : мм : сс)
                    </p>
                    <p>Километраж: <input type="number" id="edit-km" placeholder="км"></p>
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
                    <button id="button-cancel-edit">Отмена</button>
                    <button id="button-save-edit">Сохранить тренеровку</button>
                </div>
            </div>`;
}

export function getEditInputs(){
    return {
        date: document.getElementById("edit-date"),
        km: document.getElementById("edit-km"),
        mood: document.getElementById("edit-mood"),
        note: document.getElementById("edit-note"),
        tags: document.getElementById("edit-tags"),
        durationHour: document.getElementById("edit-duration-hour"),
        durationMinute: document.getElementById("edit-duration-minute"),
        durationSecond: document.getElementById("edit-duration-second"),
    }
}

export function fillEditInputs(editData, training){
    const time = getCalculatedTime(training.timeInSeconds)

    editData.date.value = training.date;
    editData.km.value = training.km;
    editData.mood.value = training.mood;
    editData.note.value = training.note;
    editData.tags.value = training.tags;
    editData.durationHour.value = time.hours;
    editData.durationMinute.value = time.minutes;
    editData.durationSecond.value = time.seconds;
}

export function saveEdit(){
    const userInput = document.getElementById("user-input");
    const training = states.trackingRunArray.find(item => item.id === states.editingId);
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
        states.editingId = null;

        userInput.innerHTML = `<div id="add-training" class="div-center">
                    <p>Дата: <input type="date" id="date"></p>
                    <p>
                        Длительность: 
                        <input type="text" id="duration-hour" maxlength="3" style="width: 25px;" value="0" >:<input type="text" id="duration-minute" maxlength="2" style="width: 15px;" value="0">:<input type="text" id="duration-second" maxlength="2" style="width: 15px;" value="0"> (ччч : мм : сс)
                    </p>
                    <p>Километраж: <input type="number" id="km" placeholder="км"></p>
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
                    <button id="add-training-button">Добавить тренеровку</button>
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

export function cancelEdit(){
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
                    <button id="add-training-button">Добавить тренеровку</button>
                </div>`;
    editingId = null;
}
