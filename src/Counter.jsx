import { useState } from "react";

export default function Counter(){
    const [count, setCount] = useState(0);
    const [sixes, setSixes] = useState(0);

    const styleCount = {
        border: "2px solid orange"
    }

    const handleClick = () =>{
        const newCount = count + 1;
        setCount(newCount);
    }

    const handleClickSix = () =>{
        const newCount = count + 6;
        const updatedSixs = sixes + 1;
        setSixes(updatedSixs)
        setCount(newCount);
    }

  return (
    <div className="{styleCount}">
        <p> Sixs: {sixes}</p>
        { count > 50 && <p> You score: 50</p> }
        <p>Count: {count}</p>
        <button onClick={handleClick}>Add Count</button>
        <button onClick={handleClickSix}>Add Six</button>
    </div>
  )
}