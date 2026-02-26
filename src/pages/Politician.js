import React, { useState } from "react";

function Politician() {
  const [update, setUpdate] = useState("");

  const postUpdate = () => {
    alert("Update Posted: " + update);
    setUpdate("");
  };

  return (
    <div className="container">
      <h2>Politician Panel</h2>

      <textarea
        placeholder="Post update for citizens..."
        value={update}
        onChange={(e) => setUpdate(e.target.value)}
      />

      <button onClick={postUpdate}>Post Update</button>
    </div>
  );
}

export default Politician;