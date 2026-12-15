const state = {
    accessToken: '' // entfernt: Zugangsdaten gehören nicht ins Repository
}

// Getter functions
const getters = {
    accessToken: (state) => {
        return state.accessToken;
    }
}

// Actions
const actions = {

}

// Mutations
const mutations = {

}
export default {
    namespaced: true,
    state,
    getters,
    actions,
    mutations
}
