import React from "react";

function ComponentList({ components, selected, setSelected }) {

  return (
    <div>

      <h3>Components</h3>

      {components.map((item) => (
        <div
          key={item.id}
          onClick={() => setSelected(item.id)}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "8px",
            cursor: "pointer",
            borderRadius:"4px",
            background: selected === item.id ? "#dbeafe" : "white"
          }}
        >
          {item.name}
        </div>
      ))}

    </div>
  );
}

export default ComponentList;