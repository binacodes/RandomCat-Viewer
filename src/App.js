import { useEffect, useState } from "react";

function App() {

  const [imageUrl, setImageUrl] = useState("");

 
  const fetchCatImage = async () => {
    try {
      const response = await fetch("https://api.thecatapi.com/v1/images/search");
      const data = await response.json();

 
      setImageUrl(data[0].url);
    } catch (error) {
      console.error("Error fetching cat image:", error);
    }
  };


  useEffect(() => {
    fetchCatImage();
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Random Cat Viewer 🐱</h1>

      {!imageUrl && <p>Loading...</p>}

      {imageUrl && (
        <img
          src={imageUrl}
          alt="Random Cat"
          onClick={fetchCatImage}
          style={{
            width: "400px",
            maxWidth: "90%",
            borderRadius: "12px",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            marginTop: "20px"
          }}
        />
      )}

      <p style={{ marginTop: "15px", fontSize: "18px" }}>
        Click the image to load a new cat 😺
      </p>
    </div>
  );
}

export default App;
