"use client";

import { searchContext } from "@/component/providers/search-providers";
import { useContext } from "react";

export default function SearchField({ activites }) {
    const { setResults, setErrorMessage } = useContext(searchContext)


    function searchHandler(event) {
        setErrorMessage("");
        const { value } = event.target;

        if (value !== "") {
            var filteredData = activites.filter(
                activity => (activity.name.toLowerCase().includes(value.toLowerCase())
                    || activity.description.toLowerCase().includes(value.toLowerCase())
                    || activity.weekday.toLowerCase().includes(value.toLowerCase())
                    || activity.time === value
                    || (activity.minAge <= value && activity.maxAge >= value))) // || []; //logical all

        }
        
        if (!filteredData.length) {
            setErrorMessage("Der er ingen resultater");
        }
        setResults(filteredData)
    }

    return (
            <div>
                <input type="search" onChange={searchHandler} />
            </div>
    )
}