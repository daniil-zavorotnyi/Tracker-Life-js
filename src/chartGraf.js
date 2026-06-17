//chart.js
export let chartKm = null;
export let chartMood = null;

export function renderCharts(data){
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