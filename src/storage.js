import { trackingRunArray } from "./state.js";

export function saveToStorage(){
    localStorage.setItem("runs", JSON.stringify(trackingRunArray));
}

export function loadFromStorage(){
    let data = localStorage.getItem("runs");

    if(data){
        trackingRunArray.length = 0;
        trackingRunArray.push(...JSON.parse(data));
    } 
}