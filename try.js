const { resolve } = require("styled-jsx/css")

const MY_PROMISE = new Promise(function(resolve, reject) {

    if ("stuff is good") {
        return resolve ("det som promiset skal indholde");
    }
    if ("stuff is bad")
        return reject ("fejlkode eller besked")
})

async function doTheThing() {
    var myBody
    fetch("adressse", {}) // fetch er en funcition der retunere promise
        .then(function (response) {
            if (response.status === 200) {
                if (response.headers["content-type"] === "application/json") {
                    return response.json()
                } else {
                    throw new Error("nuh uh");
                }
            }
        }) // opfyldte promises
        .then(function(body) {
            myBody = body.results;
        })
        .catch(function (error) {
            console.log(error)
        }) // afviste promises
        .finally(function() {

        }) // køres efter alle promises er enten opfyldt eller afvist

        try {
            const response = await fetch("adresse")
            if (response.headers["content-type"] === "application/json") {
                const myBody = await response.json();
                return(
                    <h1>{myBody.title}</h1>
                )
            }
        } catch (error) {

        } finally {

        }
}

useEffect(function () {})

setTimeout(function () {})

document.addEventListener("click", )