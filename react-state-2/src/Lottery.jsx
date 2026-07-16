import { useState } from "react";


function rendomNum() {
    return Math.floor(Math.random()*900) + 100;
}
export default function Lottery() {
    let [lottry, setLottery] = useState(null);
    
    let num = lottry;
    let sum = 0;
    while(num > 0) {
        sum += num % 10;
        num = Math.floor(num/10);
    }
    function lotteryNumGenerator() {
        setLottery(rendomNum());
    }
    return (
        <div>
            {sum !== 15? <h1>Lottery</h1> : <h1>Lottery 'Congratulations, you won'</h1>}
            
            {lottry !== null ? (
            <p>Lottery Ticket = {lottry} <br />sum = {sum}</p>
            ) :(null)}
            
            <button onClick={lotteryNumGenerator}>Get New Ticket</button>
        </div>
    )
}