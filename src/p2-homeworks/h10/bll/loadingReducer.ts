import {type} from "os";

let SET_LOADING = "SET_LOADING"
let SET_LOADING_NEW = "SET_LOADING_NEW"

const initState = {
    loading: false,
    loadingNew: true
};

export const loadingReducer = (state = initState, action: any): any => { // fix any
    switch (action.type) {
        case SET_LOADING: {
            return {...state, loading: action.loading};
        }
        case SET_LOADING_NEW: {
            return {...state, loadingNew: action.loadingNew};
        }
        default:
            return state;
    }
};

export const loadingAC = (loading: boolean) => {
    return {type: "SET_LOADING", loading}
};
export const loadingNewAC = (loadingNew: boolean) => {
    return {type: "SET_LOADING_NEW", loadingNew}
};
