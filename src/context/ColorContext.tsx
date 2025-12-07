import {createContext, type Dispatch, useContext, useReducer} from "react";
import type {ColorAction, ColorItem, ColorState} from "./ColorTypes.ts";
import {colorReducer, initialColorState} from "./ColorReducer.ts";
import {nanoid} from "nanoid";

const ColorContext = createContext<{
    state: ColorState;
    dispatch: Dispatch<ColorAction>
    addColor: (name : string, hex:string)=>void;
    removeColor:(id: string)=>void;
    setActive:(id:string|null)=>void;
} | null>(null)


export function ColorProvider({children}:{children:React.ReactNode}) {
    const [state, dispatch] = useReducer(colorReducer, initialColorState);

    // Logger didattico: mostra ogni azione in console
    function log(action: ColorAction) {
        console.log("%c[ACTION]", "color:#ff7a59;font-weight:bold", action);
        console.log("%c[STATE BEFORE]", "color:#9fb0c8", state);
    }


    function safeDispatch(action:ColorAction) {
        log(action)
        dispatch(action)
    }

    function addColor(name: string, hex:string) {
        const newColor:ColorItem = {id:nanoid(), name, hex}
        safeDispatch({type:"ADD_COLOR", payload: newColor})

    }
    function removeColor(id:string) {
        safeDispatch({type:"REMOVE_COLOR", payload:{id}})
    }
    function setActive(id:string|null) {
        safeDispatch({type:"SET_ACTIVE",payload:{id}})
    }

    return(
        <ColorContext.Provider value={ {state, dispatch, addColor, removeColor, setActive}}>
            {children}
        </ColorContext.Provider>
    )
}




export const getActiveColor = (state:ColorState) => {
    const active=state.colors.find(c=>c.id===state.activeColorId);
    return active? active.hex:null
}


export function useColors() {
    const ctx = useContext(ColorContext);
    if (!ctx) throw new Error("caciuccolo")
    return ctx
}