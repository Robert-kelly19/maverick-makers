'use client';
import { useState } from "react";
import toast from "react-hot-toast";

export default function Form(){
    const [email,setEmail] = useState("")
    const [name,setName] = useState("")
    const [loading,setLoading] = useState(false)
    const token = process.env.NEXT_PUBLIC_MAILERLITE_API_KEY;
    
    const handleSubmit = async (e:React.FormEvent) => {
         e.preventDefault();
        try {
            const res = await fetch(`https://connect.mailerlite.com/api/subscribers`,{
                method: 'POST',
                headers: {
                    'Content-Type': 'Application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({email:email, fields:{name:name}})
            })
            
            if(res.ok){
                toast.success('Welcome to the family')
            } 
        } catch (error) {
            console.log(error)
            toast.error('An error occured try later')
        } finally {
            setLoading(true)
        }
    }
    return(
        <>
        <form onSubmit={handleSubmit}>
        <input type="email" name="email" id="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required/>
        <input type="text" name="name" id="name" placeholder="Enter your full name" value={name} onChange={e => setName(e.target.value)} required />
        <button type="submit" className=" rounded-xs bg-green-800 p-2" onClick={()=>setLoading(!loading)}>{loading? <span>subscribing...</span>: <span>subscribe</span> }</button>
        </form>
        </>
    )
}