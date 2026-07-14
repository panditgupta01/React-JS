import { useState } from "react";

export default function LudoBoard() {
    let [count, setCount] = useState({green:0, red:0, blue:0, yellow:0});
    
    function updateGreen(){
        setCount((prev) => {
            return {...prev, prev:prev.green += 1}
        });
    }

    function updateRed() {
        setCount((prev) => {
            return {...count, red: prev.red += 1}
        })
    }

    function updateBlue() {
        setCount({...count, blue: count.blue += 1})
    }
    function updateYellow() {
        setCount({...count, yellow: count.yellow += 1})
    }

    return (
        <div>
            <p>Green Count = {count.green}</p>
            <button style={{backgroundColor: "green"}} onClick={updateGreen}>+</button>
            <p>Red Count = {count.red}</p>
            <button style={{backgroundColor: "red"}} onClick={updateRed}>+</button>
            <p>Blue Count = {count.blue}</p>
            <button style={{backgroundColor: "blue"}} onClick={updateBlue}>+</button>
            <p>Yellow Count = {count.yellow}</p>
            <button style={{backgroundColor: "yellow"}} onClick={updateYellow}>+</button>
        </div>
    )
}