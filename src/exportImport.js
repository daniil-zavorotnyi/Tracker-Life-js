import states from "./state.js";
import { renderApp } from "./render.js";
import { saveToStorage } from "./storage.js";

export function exportTrainingJSON(){
    let exportTrainingArray = JSON.stringify(states.trackingRunArray);
    let exportLinkJSONElement = document.getElementById("export-json-link");

    const blob = new Blob([exportTrainingArray], {
    type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    exportLinkJSONElement.href = url;
}

export function importTrainingJSON(){
    const importFile = document.getElementById("file-import");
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
}