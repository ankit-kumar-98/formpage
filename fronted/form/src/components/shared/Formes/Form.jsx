
import React, { useState } from 'react';
import './Form.css';

function Form() {
    const [formdata, setformdata] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [massage, setmassage] = useState("");

    function handleform(e) {
        setformdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    }

    async function handling(e) {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:4000/signup', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formdata)
            });

            const data = await response.json();

            if (response.ok) {
                setmassage("Signup successful!");
                setformdata({
                    name: "",
                    email: "",
                    password: ""
                });
            } else {
                setmassage(data.message || "Signup failed!");
            }
        } catch (error) {
            console.log(error);
            setmassage("Backend connection failed!");
        }
    }

    return (
        <>
            <div className="container">
                <form onSubmit={handling} className="form">
                    <p>Fill the form</p>

                    <input
                        type="text"
                        placeholder="Name"
                        name="name"
                        value={formdata.name}
                        onChange={handleform}
                        id="input-box"
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        name="email"
                        value={formdata.email}
                        onChange={handleform}
                        id="input-box"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        name="password"
                        value={formdata.password}
                        onChange={handleform}
                        id="input-box"
                    />

                    <button type="submit" id="input-box">
                        Submit
                    </button>

                    <p>{massage}</p>
                </form>
            </div>
        </>
    );
}

export default Form;
