import React from "react";
import "./PitchResult.css";
import ReactMarkdown from "react-markdown";

const PitchResult = ({ pitch, submitted }) => {
  if (!pitch) return null;

  const lines = pitch.split(/\n+/);
  console.log(lines);

  const renderLine = (line, index) => {
    if (/^".+|.+"$/.test(line.trim()) || /^".+"$/.test(line.trim())) {
      return (
        <div key={index} className="quote-box">
          <ReactMarkdown>
            {line.replace(/^"|"$/g, '')}
          </ReactMarkdown>
        </div>
      );
    } else if (!(line === "")) {
      return (
        <div key={index} className="timestamp-box">
          <ReactMarkdown>
            {line}
          </ReactMarkdown>
        </div>
      );
    }
  };

  return (
    <div className={`pitch-result-container ${submitted ? "fade-in-up" : ""}`}>
      <h2>Your Elevator Pitch</h2>
      {lines.map((line, index) => renderLine(line, index))}
    </div>
  );
};

export default PitchResult;