import React, { useState } from "react";
import axios from "axios";
import "./PitchInput.css";

const PitchInput = ({ setPitch, submitted, setSubmitted }) => {

    const [topic, setTopic] = useState("");
    const [level, setLevel] = useState("beginner");

    const SERVER_URL = import.meta.env.VITE_SERVER_URL;

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(`${SERVER_URL}/pitch`, {
                topic, 
                level
            });

            setPitch(response.data.pitch);
            setSubmitted(true);

        } catch (error) {
            console.error("Failed to generate pitch:", error);
        }

    }

    return (

        <div className={`pitch-input-container ${submitted ? "move-up": ""}`}>
            <form className="input-box" onSubmit={handleSubmit}>
                <input 
                    type="text"
                    placeholder="Describe your idea"
                    autoFocus
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    required
                />
                <select value={level} onChange={(e) => setLevel(e.target.value)}>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="expert">Expert</option>
                </select>

                <button type="submit">Generate Pitch</button>
            </form>
        </div>
    );

};

export default PitchInput;
