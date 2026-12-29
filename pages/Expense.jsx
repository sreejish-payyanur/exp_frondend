import { useEffect, useState ,} from "react"
import { useParams } from "react-router-dom"
import moment from "moment"

export function Expense(){
    const { id } = useParams()
    const [date,setdate]=useState("")
    const [particulars,setparticulars]=useState("")
    const [amount,setamount]=useState("")
    const [expenses, setExpenses] = useState([]);
    const [refresh,setrefresh]=useState(false)


    const addexpense=async()=>{
        let expense = {
            date: date,
            particulars: particulars,
            amount: amount,
            user:localStorage.getItem("id")
        }
         try {
            const response = await fetch(
                "http://localhost:6785/expense/",
                {
                    method: "POST",
                    headers: {
                        "content-type": "application/json",
                    },
                    body: JSON.stringify(expense),
                }
            );
            
            if (response.ok) {

                alert("expense added ")
                const data = await response.json();
                 setrefresh(prev=>!prev)
            }
            
            else { alert("error") }
        }
        catch {
            alert("error")
        }
    }
    const getExpenses = async () => {
    try {
        const response = await fetch(`http://localhost:6785/expense/${id}`);
        const data = await response.json();

        setExpenses(data);
    }
    catch (error) {
        console.log(error);
    }
};
useEffect(()=>{getExpenses()},[refresh])

const deletexpense=async(id)=>{
    try {
            const response = await fetch(
                `http://localhost:6785/expense/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        "content-type": "application/json",
                    },
                }
            );
            setrefresh(prev=>!prev)
}
catch(err){
    alert(err)
}


}
    return(
        <div>
        <div><h1>Expense track</h1></div>
        <div>
            <table border={1}>
                <tr>
                    <th>TIME</th>
                    <th>DETAILS</th>
                    <th>AMOUNT</th>
                    <th>ACTION</th>
                </tr>

                {expenses["data"]?.map((item)=>(<tr><td>{moment(item.date).format("MMM Do YY")}</td> <td>{item.particulars}</td><td>{item.amount}</td> <td> <button onClick={()=>deletexpense(item._id)} >DELETE</button> </td> </tr>))}
                <tr><td><input type="date" onChange={e=>setdate(e.target.value)}/></td><td><input type="text" onChange={e=>setparticulars(e.target.value)}/></td><td><input type="number" onChange={e=>setamount(e.target.value)}/></td></tr>
                 <tr><th colSpan={2}>tottal</th><td>{expenses["total"]}</td></tr>
            </table>
            <button onClick={addexpense}>add </button> <button>total</button>
        </div>
        </div>
    )
}