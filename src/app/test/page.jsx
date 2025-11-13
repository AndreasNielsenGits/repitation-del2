"use client";
import useFetch from "@/hooks/use-fetch";
import myFetch from "@/utils/my-fetch";
import { useActionState } from "react";




export default function TestPage() {
    const [formState, formAction, pending] = useActionState();
    //const [etState, setEtState] = useState(true);

    //async function submitHandler(event) {
        //const data = await myFetch("", {
            //method: "POST",
            //body: {}
        //});
    //} catch (error) {

    //} finally {
        //setEtAndetState
    //}


    //};

    console.log(data);


    return (
        <>
            <h1>Test</h1>
            <form action={formAction}>
                <input type="text" name="fornavn" />
                <button type="submit">Gem</button>
            </form>
        </>
    )
}