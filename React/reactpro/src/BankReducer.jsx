import {useReducer, useState} from "react";

export default function BankReducer() {
    function reducer(state, action) {
        if (action.type =="add"){
            return {...state, balance: state.balance + action.payload}
        };

        if (action.type=="substract"){
            return {...state, balance: state.balance - action.payload}
        }
    }
    const [state, dispatch] = useReducer(reducer, {balance: 0})
    const [amount, setamount] = useState (0)
    return (
        <div>
            <div>
               Balance: 
            </div>
           <div>
             {state.balance} 
           </div>
           <div> 
            <input value={amount} onChange={(e)=>setamount(e.target.value)}/>
           </div>
            <div>
                <button onClick={()=>dispatch({type: "add", payload: Number(amount)})}>Deposit</button>
                <button onClick={()=>dispatch({type:"substract", payload: Number(amount)})} >Withdraw</button>
            </div>
        </div>
    );
}