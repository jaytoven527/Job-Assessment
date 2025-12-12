import React from "react";
import Student from "./Student";
import { useState, useEffect } from "react";


function Log({children}: {children: any}) {
    console.log(children)
    return <pre>{JSON.stringify(children, null, 3)}</pre>
}


export default function Data() {
    const [data, setData]   = useState(null);
    const [error, setError] = useState(null);

    if (!data) {
        return 'This is not what I expected.'
    }

    useEffect(() => {
        (async function() {
            try {
                const response = await fetch('https://api.hatchways.io/assessment/students');
                const obj      = await response.json();
                setData(obj);
            } catch(e) {
                setError(null);
            }
        })()
    }, []);


    if (!data) {
        return 'no data provided'
    }


    const { students } = data;
    return (
        <>
            <div id="student-data">

            </div>
            <Log>{data}</Log>
        </>
    )

}