import React, { useState } from "react";

function DiagramViewer({ image }) {

  const [zoom, setZoom] = useState(1);

  if (!image) {
    return <p>No image uploaded</p>;
  }

  return (
    <div>

      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setZoom(zoom + 0.2)}>Zoom In</button>
        <button onClick={() => setZoom(zoom - 0.2)}>Zoom Out</button>
        <button onClick={() => setZoom(1)}>Reset</button>
      </div>

      <img
        src={image.url}
        alt="diagram"
        style={{
          transform: `scale(${zoom})`,
          maxWidth: "100%"
        }}
      />

    </div>
  );
}

export default DiagramViewer;