import type {ColorAction, ColorState} from "./ColorTypes.ts";


export const initialColorState : ColorState = {
    colors: [],
    activeColorId : null,
    theme: "dark",
    font: "inter"
}


export function colorReducer(state : ColorState, action : ColorAction) {
        switch (action.type) {
            case "ADD_COLOR":
                return {
                    ...state,
                    colors: [...state.colors, action.payload]
                };
            case "REMOVE_COLOR":
                return {
                    ...state,
                    colors: state.colors.filter(c => c.id !== action.payload.id),
                    activeColorId: state.activeColorId === action.payload.id ? null : state.activeColorId,
                };
            case "SET_ACTIVE":
                return {
                    ...state,
                    activeColorId: action.payload.id,
                };

            case "SET_THEME":
                return {
                    ...state,
                    theme: action.payload
                };
            case "SET_FONT":
                return {
                    ...state,
                    font: action.payload
                };
            default:
                return state;
        }
}