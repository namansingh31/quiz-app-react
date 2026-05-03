import React from "react";

function Option({ options, selectedOption, onOptionChange }) {
  return (
    <div>
      {options.map((option, index) => (
        <div key={index}>
          <input
            type="radio"
            name="option"
            value={option}
            checked={selectedOption === option}
            onChange={onOptionChange}
          />
          {option}
        </div>
      ))}
    </div>
  );
}

export default Option;