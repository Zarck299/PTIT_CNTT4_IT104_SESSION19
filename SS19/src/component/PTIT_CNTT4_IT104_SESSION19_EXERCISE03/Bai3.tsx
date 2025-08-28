import {useState, useRef, useEffect}from 'react'

export default function ComponentRenderCount() {
    const [value, setValue] = useState("");
    const renderCount = useRef(0);
    useEffect(() => {
        renderCount.current + 1;
    })
  return (
    <div style={{textAlign: "center", marginTop: "20px"}}>
      <h2>Component Render Counter</h2>
      <input type="text" value={value} placeholder='Enter the value...' onChange={(e) => setValue(e.target.value)}/>
      <p>Gía trị nhập vào: {value}</p>
      <p>Số lần render: {renderCount.current} lần</p>
    </div>
  )
}
