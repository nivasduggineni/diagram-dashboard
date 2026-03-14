import React from "react";

function UploadBox({ setImage }) {

  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage({
        url: URL.createObjectURL(file),
        name: file.name
      });
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input type="file" accept="image/png, image/jpeg" onChange={handleUpload} />
    </div>
  );
}

export default UploadBox;