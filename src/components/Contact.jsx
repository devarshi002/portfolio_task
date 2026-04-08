import { useState } from "react";

export default function Contact(){

    const [form, setForm] = useState({
        name:"",
        email:"",
        message:""
    });

    const [errors,setErrors] = useState({});

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    }

    //validation
    function validate(){
        let newErrors ={};

        if(!form.name.trim()){
            newErrors.name = "Name is required";
        }

        if(!form.email.includes("@")){
            newErrors.email="Invalid email"
        }
        if(form.message.length<10){
            newErrors.message="Message must be at least 10 characters"
        }
        return newErrors
    }

    //function submit
    function handleSubmit(e){
        e.preventDefault()

        const validationErrors = validate();
        setErrors(validationErrors)
        if(Object.keys(validationErrors).length===0){
            alert("Message sent")
            setForm({name:"", email:"", message:""})
        }
    }

    return (
        <section className=" py-16 px-6 bg-white">
            <h2 className=" text-3xl font-bold text-center mb-10">Contact Me</h2>

            <form action="" onSubmit={handleSubmit} className=" max-w-xl mx-auto space-y-4">
                <div>
                    <input type="text"
                    name="name"
                    placeholder="your name"
                    value={form.name}
                    onChange={handleChange} 
                    className="w-full p-3 border rounded-2xl"/>

                    <p className=" text-red-500 text-sm">{errors.name}</p>
                </div>

                <div>
                    <input type="text"
                    name="email"
                    placeholder="your email"
                    value={form.email}
                    onChange={handleChange} 
                    className=" w-full border rounded-2xl p-3"/>
                    <p className=" text-red-500 text-sm">{errors.email}</p>
                </div>

                <div>
                    <textarea name="message" id=""
                    placeholder="your massage"
                    value={form.message}
                    onChange={handleChange} 
                    className=" w-full border rounded-2xl p-3"/>

                    <p className=" text-red-500 text-sm">{errors.message}</p>
                </div>

                <button className=" w-full bg-blue-500 py-3 text-white rounded-2xl hover:bg-blue-600">Send Message</button>
            </form>
        </section>
    )
}