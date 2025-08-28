import {useRef} from 'react'

export default function ScrollSection() {
    const sectionRef = useRef<HTMLDivElement | null>(null);
    const handleScroll = () => {
        sectionRef.current?.scrollIntoView({behavior: 'smooth'})
    };
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {/* Header */}
      <div
        style={{
          height: "300px",
          background: "#007bff",
          color: "white",
          textAlign: "center",
          paddingTop: "80px",
        }}
      >
        <h1 style={{ fontSize: "36px" }}>🧭 Cuộn tới nội dung</h1>
        <button
          onClick={handleScroll}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid #333",
            cursor: "pointer",
          }}
        >
          Đi tới phần nội dung
        </button>
      </div>

      {/* Nội dung giả lập */}
      <div style={{ padding: "40px", lineHeight: "1.6", background: "#f2f2f2" }}>
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.</p>
        <p>Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.</p>
        <p>Thêm đoạn giả lập nữa...</p>
        <p>Thêm đoạn giả lập nữa...</p>
        <p>Thêm đoạn giả lập nữa...</p>
        <p>Thêm đoạn giả lập nữa...</p>
        <p>Thêm đoạn giả lập nữa...</p>
      </div>

      {/* Section mục tiêu */}
      <div
        ref={sectionRef}
        style={{
          height: "300px",
          background: "#ffeeba",
          textAlign: "center",
          paddingTop: "100px",
          fontSize: "24px",
        }}
      >
        🎯 Đây là phần nội dung mục tiêu!
      </div>
    </div>
  )
}
