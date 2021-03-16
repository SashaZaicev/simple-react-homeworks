import {initialPeople} from "../HW8";

export const homeWorkReducer = (state: any = initialPeople, action: any): any => {
    switch (action.type) {
        case "sort": {

            // сортировка по алфавиту
            return [...state.map((el: any) => el)].sort((a, b) => (a.name > b.name ? 1 : -1));
        }
        case "down": {

            // сортировка по алфавиту в обратном порядке
            return [...state.map((el: any) => el)].sort((a, b) => (a.name > b.name ? -1 : 1));
        }
        //сортировка по возрасту
        case "check": {

            return [...state.map((el: any) => el)].filter((a) => (a.age >= 18));
        }
        default:
            return state
    }
};