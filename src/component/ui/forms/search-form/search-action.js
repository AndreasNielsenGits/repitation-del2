"use server";

export default async function SearchAction(prevState, formData) {
    // const keyword = formData.get("keyword");
    const { keyword } = Object.fromEntries(formData)

    const response = await fetch(`${process.env.API_BASE_URL}/activities`)

    if (!response.ok)
        return {
    status: "det virker ikke"
}

const json = await response.json();

const filteredData = json.filter(activity => (activity.name.toLowerCase().includes(keyword.toLowerCase())
    || activity.description.toLowerCase().includes(keyword.toLowerCase())
    || activity.weekday.toLowerCase().includes(keyword.toLowerCase())
    || activity.time === keyword
    || (activity.minAge <= keyword && activity.maxAge >= keyword )));

    return filteredData
}
