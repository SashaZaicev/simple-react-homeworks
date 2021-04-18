import {AppStoreType} from "../../h10/bll/store";
import {type} from "os";

const SET_THEMES = 'SET-THEMES'
const initState = {
    themes: "dark"
};
type InitialState = typeof initState //типизация для стейта

export const themeReducer = (state = initState, action: ActionsTypes): InitialState => { // fix any
    switch (action.type) {
        case SET_THEMES: {

            return {...state, themes: action.themes};
        }
        default:
            return state;
    }
};

// export const changeThemeC = (themes: string) => ({
//     type: "SET-THEMES", themes
// } as const); // fix any
export const action = {
    changeThemeC : (themes: string) => ({
    type: "SET-THEMES", themes
} as const)
}

//типизация для ActionCreator
type ActionsTypes = InferActionType<typeof action>

type PropertiesTypes<T> = T extends { [key: string]: infer U } ? U : never;
type InferActionType<T extends { [key: string]: (...arg:any[])=>any }> = ReturnType<PropertiesTypes<T>>