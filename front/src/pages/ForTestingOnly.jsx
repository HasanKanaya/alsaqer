import { useEffect, useState } from "react";

function ForTestingOnly() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/test")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error("❌ Error:", err));
  }, []);
  return (
    <>
      <h1>Everything is working just fine</h1>
      <p>
        رسالة من الباكند: <strong>{message}</strong>
      </p>
    </>
  );
}

export default ForTestingOnly;
