"use server"

import myFetch from "@/utils/my-fetch"

export default async function dimsedut(prevState, formData) {
    const {fornavn} = Object.fromEntries(formData)

    //validering

    try {
    const data = await myFetch("adresse", {
        method: "POST",
        body: JSON.stringify({
            fornavn
        })
    })

    return {
        success: true,
        data: {
            fornavn: data.fornavn
        }
    }
} catch (error) {
    return {
        success: false,
        error: ["NÆH!"]
    }
}
}