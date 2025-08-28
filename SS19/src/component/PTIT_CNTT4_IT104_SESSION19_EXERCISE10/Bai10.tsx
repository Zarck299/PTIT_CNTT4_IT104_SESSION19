import { memo, useState } from "react";

const Item = memo(
  ({ index, selected, onSelect }: { index: number; selected: boolean; onSelect: (index: number) => void }) => {
    console.log("Render item", index);
    return (
      <div
        style={{
          padding: "8px",
          margin: "4px",
          border: "1px solid gray",
          background: selected ? "lightblue" : "white",
        }}
      >
        <span>Item {index}</span>
        <button onClick={() => onSelect(index)} style={{ marginLeft: "8px" }}>
          Chọn
        </button>
      </div>
    );
  }
);

export default function ItemList() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <div>
      {Array.from({ length: 100 }, (_, i) => (
        <Item key={i} index={i} selected={selectedIndex === i} onSelect={setSelectedIndex} />
      ))}
    </div>
  );
}
