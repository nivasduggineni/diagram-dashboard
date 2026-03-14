import React, { useState, useEffect } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { getComponents } from "../services/api";
import "../static/style.css";
function Dashboard() {

  const [image, setImage] = useState(null);
  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getComponents().then((data) => setComponents(data));
  }, []);

  return (
    <div style={{
      padding: "20px",
      fontFamily: "Arial",
      background: "#f5f6fa",
      minHeight: "100vh"
    }}>

      <h1 style={{ marginBottom: "20px" }}>
        Diagram Dashboard
      </h1>

      <UploadBox setImage={setImage} />

      {image && <p>File: {image.name}</p>}

      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px",
        flexWrap:"wrap"
      }}>

        <div style={{
          flex: 2,
          background:"white",
          padding:"15px",
          borderRadius:"6px"
        }}>
          <DiagramViewer image={image}/>
        </div>

        <div style={{
          flex:1,
          background:"white",
          padding:"15px",
          borderRadius:"6px"
        }}>
          <ComponentList
            components={components}
            selected={selected}
            setSelected={setSelected}
          />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;