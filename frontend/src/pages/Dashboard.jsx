import { useEffect } from "react";
import { AppBar } from "../components/AppBar"
import { Balance } from "../components/Balance"
import { Users } from "../components/Users";
import axios from "axios";
import { useState } from "react";

export const Dashboard = ()=>{
    const [balance, setBalance] = useState("");
    useEffect(()=>{
        const fetchBalance = async () => {
            try {
                const response = await axios.get("http://localhost:3000/api/v1/account/balance",{
                    headers:{
                        "Authorization": "Bearer " + localStorage.getItem("token")
                    }
                });
                setBalance(response.data.balance);
            } catch (error) {
                console.error("Error fetching balance",error);
            }
        }
        fetchBalance();
    },[])
    return <div>
        <AppBar/>
        <div>
            <Balance value={balance}/>
            <Users/>
        </div>
        
    </div>
}