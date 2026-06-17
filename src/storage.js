import { states } from "./state.js";

export function saveToStorage(){
    localStorage.setItem("runs", JSON.stringify(states.trackingRunArray));
}

export function loadFromStorage(){
    let data = localStorage.getItem("runs");

    if(data){
        states.trackingRunArray.length = 0;
        states.trackingRunArray.push(...JSON.parse(data));
    } 
}