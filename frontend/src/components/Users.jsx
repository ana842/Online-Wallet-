import { useEffect, useState } from "react"
import {Button} from"../components/Button"
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const Users = ()=>{
    const [users,setUsers] = useState([]);
    const [filter,setFilter] = useState("");
    useEffect(()=>{
        try {
            axios.get("http://localhost:3000/api/v1/user/bulk?filter="+filter)
            .then(response => {
                setUsers(response.data.user);
            })
        } catch (error) {
            console.error("Error fetching the users", error);
        }
    }, [filter])
    return <div>
        <div className="font-bold mt-6 text-lg p-1">
            Users
        </div>
        <div className="my-2">
            <input onChange={(e)=>{
                setFilter(e.target.value)
            }} type="text" placeholder="Search User..." className="w-full px-2 py-1 border-rounded border-slate-200 "/>
        </div>
        <div> {users.map(user => <User user = {user}/>)} </div>
    </div>
} 

function User ({user}){
    const navigate = useNavigate();
    return(
        <div className="flex justify-between p-2 rounded-lg">
            <div className="flex">
                <div className="rounded-full w-10 h-10 flex justify-center items-center bg-slate-200 mt-1 mr-2 text-xl font-bold">
                    {user.firstName[0].toUpperCase()}
                </div>
                <div className="flex flex-col justify-center h-full font-semibold">
                    <div>{user.firstName} {user.lastName} </div>
                </div>
            </div>
            <div className="flex flex-col justify-center h-full">
                <Button onClick={
                    (e)=>{
                        navigate("/send?id="+user.id+ "&name=" + user.firstName)
                    }
                } label={"Send Money"}/>
            </div>
        </div>
    )
}