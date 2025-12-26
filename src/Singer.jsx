export default function Singer({singer}){
    console.log(singer)
    return (
        <div className="singer">
            <h3>Singer Name: {singer.name}</h3>
            <p>Singer Age: {singer.age}</p>
        </div>
    )
}