import {useState} from 'react'

export default function Slogan() {
    const quotes: string[] = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
  ];
  const [quote, SetQuotes] = useState<string>("Nhấn nút để lấy câu mới");
  const handleClick = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    SetQuotes(quotes[randomIndex])
  }
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>{quote}</h2>
      <button
        onClick={handleClick}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
  )
}
