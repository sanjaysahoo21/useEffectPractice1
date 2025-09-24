import React from "react";
import { useState, useEffect } from "react";

function useEffectPractice() {
    const [data, setData] =  useState(0);
    useEffect(()=>{
        alert("hello");   
    },[data])
    return (
        <>
            <div>
                <button onClick={() => setData(data+1)}>click</button>
            </div>
        </>
    )
}

export default useEffectPractice;