"use client";

import { createContext, useState } from "react";

export const searchContext = createContext(null);

export default function SearchProvider({children}) {
    const [results, setResults] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");

    return (
        <searchContext.Provider value={{ results, setResults, errorMessage, setErrorMessage}}>
            {children}
        </searchContext.Provider>
    )
}