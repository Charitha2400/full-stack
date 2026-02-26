import React, { useState } from "react";

function Citizen() {
  const [issue, setIssue] = useState("");

  const submitIssue = () => {
    alert("Issue Submitted: " + issue);
    setIssue("");
  };

  return (
    <div className="container">
      <h2>Citizen Panel</h2>

      <textarea
        placeholder="Report your issue..."
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
      />

      <button onClick={submitIssue}>Submit Issue</button>
    </div>
  );
}

export default Citizen;