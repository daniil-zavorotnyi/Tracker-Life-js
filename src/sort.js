export function setSort(type){
    if(states.filterStates.sortDirection == null || states.filterStates.sortType != type){
        states.filterStates.sortDirection = "asc";
    }else if(states.filterStates.sortDirection == "asc") {
        states.filterStates.sortDirection = "desc";
    }else if(states.filterStates.sortDirection == "desc"){
        states.filterStates.sortDirection = "asc" ;
    }

    states.filterStates.sortType = type;

    renderApp();
}

export function clearSort(){
    states.filterStates.sortType = null;
    states.filterStates.sortDirection = null;
    console.log(states.filterStates.sortType);
    renderApp();
}

export function getSort(trackingRunArrayFiltred, sortType, sortDirection){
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