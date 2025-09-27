import {Heading} from "../components/Heading";
import {SubHeading} from "../components/SubHeading";
import {InputBox} from "../components/InputBox";
import {Button} from "../components/Button";
import {BottomWarning} from "../components/BottomWarning";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const Signin = ()=>{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const Navigate = useNavigate();

    return <div id="mainDiv" className="bg-slate-300 h-screen flex justify-center ">
        <div id="subDiv" className="flex flex-col justify-center">
            <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
                <Heading label={"Sign In"}/>
                <SubHeading label={"Enter your creds to access your Account"}/>
                <InputBox onChange={e=>{
                    setEmail(e.target.value);
                }} label={"Email"} placeholder={"jd@xmail.com"}/>
                <InputBox onChange={e=>{
                    setPassword(e.target.value);
                }} label={"Password"} placeholder={"12345678"}/>

                <div className="pt-4"> <Button label={"Sign In"} 
                onClick = {async() => {
                    try {
                        const response = await axios.post("http://localhost:3000/api/v1/user/signin",{
                            email,
                            password
                        })
                        const token = response.data.token;
                        if(token){
                            localStorage.setItem("token",response.data.token);
                            alert(response.data.message);
                            Navigate("/dashboard");
                        }else{
                            alert(response.data.message);
                        }
                    } catch (err) {
                        alert(error);
                    }
                }}/></div>
                <BottomWarning label={"Don't have an Account?"} buttonText={"Sign Up!"} to={"/signup"}/>
            </div>
        </div>
    </div>
}