import { getCalculatedTime, getCalculatedPaceFromSeconds, getCalculatedPaceFromTime, getCalculatedTimeInSeconds } from "./utils.js"; 

export function renderStats(data){
    const statisticTable = document.getElementById("statisticTable");
    const stats = calculateStats(data);

    statisticTable.innerHTML = renderStatsHeader();
    statisticTable.appendChild(renderStatsRow(stats));
}

export function renderStatsHeader(){
    return `
        <tr id="statisticTr">
            <td>Количество тренеровок</td>
            <td>Всего км</td>
            <td>Средний pace</td>
            <td>Средние настроение</td>
        </tr>`;
}


export function renderStatsRow(stats){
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

export function calculateStats(data){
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