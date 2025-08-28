import {useEffect, useState} from 'react'

export default function KeyTracker() {
    const [key, setKey] = useState<string>("");
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            setKey(e.key)
        }
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            removeEventListener("keydown", handleKeyDown);
        };
    }, [])
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>⌨️ Phím bạn vừa nhấn:</h2>
      <div
        style={{
          border: "2px dashed #333",
          borderRadius: "8px",
          padding: "30px 60px",
          fontSize: "48px",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        {key ? `[ ${key.toUpperCase()} ]` : "Hãy nhấn 1 phím bất kỳ"}
      </div>
    </div>
  )
}
