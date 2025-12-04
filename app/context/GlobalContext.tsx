import { create } from "zustand";

export const useStore = create((set) => ({
  data: "",
  setData: (d : any) => set({ data: d })
}));

/*import React, { createContext, useContext, ReactNode, SetStateAction, Dispatch } from "react";

interface StateContextType {
    activeMenu: boolean
    setActiveMenu: Dispatch<SetStateAction<boolean>>;
}

export const StateContext = createContext<StateContextType>({
    activeMenu: true,
    setActiveMenu: () => {}
});

type ContextProviderProps = {
    children?: ReactNode
}

export const ContextProvider = ({ children }: ContextProviderProps) => {
    const [activeMenu, setActiveMenu] = React.useState(true);

    return (
        <StateContext.Provider value={{ activeMenu, setActiveMenu }}>
            {children}
        </StateContext.Provider>
    )
}*/