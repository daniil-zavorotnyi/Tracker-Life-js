import states from "./state.js";
import { getCalculatedTimeInSeconds  } from "./utils.js";
import { saveToStorage } from "./storage.js";
import { renderApp } from "./render.js";

export function addTraining(){  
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

export function getTrainingData(){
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

export function addTrainingToArray(data){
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

export function validateTraining(data){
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

export function showError(message){
    const errorDiv = document.getElementById("error");

    const errorOutput = document.createElement("p");
    errorOutput.classList.add("error"); 
    errorOutput.textContent = message;

    errorDiv.innerHTML = "";
    errorDiv.appendChild(errorOutput);
}

export function resetInputs(){
    document.getElementById("date").value = '';
    document.getElementById("km").value = '';
    document.getElementById("mood").value = 1;
    document.getElementById("note").value = '';
    document.getElementById("duration-hour").value = 0;
    document.getElementById("duration-minute").value = 0;
    document.getElementById("duration-second").value = 0;
}

export function deleteTraining(id){
    let newArray = states.trackingRunArray.filter((item) => item.id !== id);
    states.trackingRunArray.length = 0;
    states.trackingRunArray.push(...newArray)
    saveToStorage();
    renderApp();
}

export function toggleFavorite(toggleId) {
    const favoriteObj = states.trackingRunArray.find(item => item.id === toggleId);
    if (!favoriteObj) return;

    favoriteObj.favorite = !favoriteObj.favorite;

    saveToStorage();
    renderApp();
    states.editingId = null;
}
