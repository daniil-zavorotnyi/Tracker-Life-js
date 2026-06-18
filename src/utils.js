import { initEventListeners } from "./events.js";

export function normalizeSearch(input){
    return input?.trim().toLowerCase() || "";
}

export function calculatePace(durationHourInputId, durationMinuteInputId, durationSecondInputId, kmInputId, paceOutputId){
    //initEventListeners();
    let durationHourInput = document.getElementById(durationHourInputId);
    let durationMinuteInput = document.getElementById(durationMinuteInputId);
    let durationSecondInput = document.getElementById(durationSecondInputId);
    let kmInput = document.getElementById(kmInputId);

    //console.log(durationHourInput?.value || 0);

    let paceOutput = document.getElementById(paceOutputId);

    if(durationHourInput == null && durationMinuteInput == null && durationSecondInput == null && kmInput == null) return;

    paceOutput.innerHTML = getCalculatedPaceFromTime(durationHourInput.value, durationMinuteInput.value, durationSecondInput.value, kmInput.value);
}

export function getCalculatedPaceFromTime(durationHour, durationMinute, durationSecond, km){
    let timeSecondsResult = parseInt(Number(durationSecond) + (Number(durationMinute) * 60) + (Number(durationHour) * 60 * 60));

    let paceCalculated = timeSecondsResult / Number(km);
    let paceCalculatedMinute = parseInt(paceCalculated / 60);
    let paceCalculatedSeconds = parseInt(paceCalculated % 60);

    let paceString = `${paceCalculatedMinute}:${paceCalculatedSeconds < 10 ? "0" + paceCalculatedSeconds : paceCalculatedSeconds}`;

    if((Number(durationHour) > 0 || Number(durationMinute) > 0 || Number(durationSecond) > 0) && Number(km) > 0){
        return `${paceString} мин/км`;
    }else {
        return ` - мин/км`;
    }
}

export function getCalculatedPaceFromSeconds(timeSecondsResult, km){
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

export function getCalculatedTime(timeInSeconds){
    let hourCalculated = parseInt(timeInSeconds / 3600);
    let minuteCalculated = parseInt((timeInSeconds % 3600) / 60);
    let secondCalculated = parseInt(timeInSeconds % 60);

    return {
        hours: hourCalculated,
        minutes: minuteCalculated,
        seconds: secondCalculated
    }
}

export function getCalculatedTimeInSeconds(hours, minutes, seconds){
    return Number(seconds) + (Number(minutes) * 60) + (Number(hours) * 60 * 60);
}