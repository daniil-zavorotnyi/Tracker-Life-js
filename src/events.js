export function initEventListeners(){
    document.getElementById("add-training-button").addEventListener("click", addTraining);
    document.getElementById("filter-button").addEventListener("click", setFilter);
    document.getElementById("search-text").addEventListener("input", setSearch);
    document.getElementById("search-text").addEventListener("change", setSearch);
    document.getElementById("button-cancel-edit")?.addEventListener("click", cancelEdit);
    document.getElementById("button-save-edit")?.addEventListener("click", saveEdit);
    ["duration-hour", "duration-minute", "duration-second", "km"]?.forEach(id => {
        document.getElementById(id)?.addEventListener("input", () => {
            calculatePace('duration-hour', 'duration-minute', 'duration-second', 'km', 'pace-output');
        });
    });
    ["edit-duration-hour", "edit-duration-minute", "edit-duration-second", "km"]?.forEach(id => {
        document.getElementById(id)?.addEventListener("input", () => {
            calculatePace('edit-duration-hour', 'edit-duration-minute', 'edit-duration-second', 'edit-km', 'edit-pace-output');
        });
    });
    document.getElementById("export-json-link").addEventListener("click", exportTrainingJSON);
    document.getElementById("file-import").addEventListener('change', importTrainingJSON);
}