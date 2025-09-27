import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {Heading} from "../components/Heading";
import {SubHeading} from "../components/SubHeading";
import {InputBox} from "../components/InputBox";
import {Button} from "../components/Button";
import {BottomWarning} from "../components/BottomWarning";

export const Signup = ()=>{
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPasswordName] = useState("");
    const navigate = useNavigate();

    return <div className="bg-slate-300 h-screen flex justify-center"> 
        <div className="flex flex-col justify-center">
            <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
                <Heading label={"Sign Up"}/>
                <SubHeading label={"Enter your information to create an Account"}/>
                <InputBox onChange = {e=>{
                    setFirstName(e.target.value)
                }} label={"First Name"} placeholder={"John"}/>
                <InputBox onChange = {e=>{
                    setLastName(e.target.value)
                }} label={"Last Name"} placeholder={"Doe"}/>
                <InputBox onChange = {e=>{
                    setUsername(e.target.value)
                }} label={"Email"} placeholder={"jd@xmail.com"}/>
                <InputBox onChange = {e=>{
                    setPasswordName(e.target.value)
                }} label={"Password"} placeholder={"12345678"}/>

                <div className="pt-4"> <Button onClick={
                    async ()=>{
                        try {
                            const res = await axios.post("http://localhost:3000/api/v1/user/signup", {
                                username,
                                password,
                                firstName,
                                lastName
                            });
                            localStorage.setItem("token",res.data.token)
                            navigate("/dashboard")
                        } catch (error) {
                            console.log("Kuch gadbad toh hua hua in data fetching while signup !");
                            console.log(error);
                        }
                    }
                }label={"Sign Up"}/> </div>
                <BottomWarning label={"Already have an Account ?"} buttonText={"Sign In!"} to={"/signin"}/>
            </div>
        </div>
    </div>
}