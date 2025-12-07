
export interface ColorItem {
    id: string,
    name: string,
    hex: string
}

export interface ColorState{
    colors: ColorItem[];
    activeColorId: string | null;

    theme: "light" | "dark";
    font: "inter" | "serif"
}


export type ColorAction=
    | {type: "ADD_COLOR", payload: ColorItem}
    | {type: "REMOVE_COLOR", payload: {id:string}}
    | {type: "SET_ACTIVE", payload: {id: string | null}}
    | {type: "SET_THEME", payload: "light" | "dark"}
    | {type: "SET_FONT", payload: "inter" | "serif"}

