let states = {
    trackingRunArray: [],
    filterStates: {
        tags: "all",
        mood: "all",
        search: null,
        favoritesOnly: false,
        sortType: null,
        sortDirection: null
    },
    editingId: null,
    typeOfRun: {
        long: "Длительная",
        interval: "Интервалы",
        tempo: "Темповая",
        easy: "Легкий бег",
        another: "Другое"
    },
};

export default states;
