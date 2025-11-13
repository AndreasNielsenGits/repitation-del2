"use client";

import { useContext } from "react";
import ActivityCard from "../activity-card";
import { searchContext } from "@/component/providers/search-providers";

function list (activity) {
    return <li key={activity.id}><ActivityCard activity={activity}/></li>
}

export default function ActivityList({activities}) {

    const actualList = activities ? activities : useContext(searchContext)
    
 
    return (
        <>
            <p>{actualList.errorMessage}</p>
        <ul>
            {actualList.length ? activities.map(list)
            : actualList.results?.map(list)
            }
        </ul>
        </>
    )
}