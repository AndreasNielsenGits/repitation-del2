"use client";

import { useEffect, useState, } from "react";



export default function useFetch(url, options) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);

    useEffect(function() {
        myFetch(url, options)
        .then(data => setData(data))
        .catch(error => setError(error))
        .finally(() => setLoading(false));
    }, [])

    return {data, loading, error}
}