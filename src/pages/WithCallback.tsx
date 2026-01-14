import { useState, useCallback, memo } from "react";

// 子组件：用 memo 包裹，只有 props 变化时才重新渲染
const Button = memo(
  ({ onClick, children }: { onClick: () => void; children: string }) => {
    console.log(`🟢 [WithCallback] 渲染子组件: ${children}`);

    return (
      <button
        onClick={onClick}
        style={{
          padding: "10px 20px",
          margin: "5px",
          backgroundColor: "#51cf66",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

export const WithCallback = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  console.log("🟢 [WithCallback] 父组件渲染");

  // ✅ 使用 useCallback，依赖项是 count1
  // 只有 count1 变化时，这个函数才会重新创建
  const increment1 = useCallback(() => {
    setCount1((prev) => prev + 1);
  }, []); // 使用函数式更新，不需要依赖 count1

  // ✅ 使用 useCallback，依赖项是 count2
  const increment2 = useCallback(() => {
    setCount2((prev) => prev + 1);
  }, []); // 使用函数式更新，不需要依赖 count2

  return (
    <div
      style={{
        padding: "20px",
        border: "2px solid #51cf66",
        borderRadius: "10px",
      }}
    >
      <h2 style={{ color: "#51cf66", marginTop: 0 }}>✅ 使用 useCallback</h2>

      <div
        style={{
          backgroundColor: "#f0fdf4",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "15px",
        }}
      >
        <p style={{ margin: "5px 0", fontSize: "16px" }}>
          <strong>计数器 1:</strong> {count1}
        </p>
        <p style={{ margin: "5px 0", fontSize: "16px" }}>
          <strong>计数器 2:</strong> {count2}
        </p>
      </div>

      <div>
        <Button onClick={increment1}>点击增加计数器 1</Button>
        <Button onClick={increment2}>点击增加计数器 2</Button>
      </div>

      <div
        style={{
          marginTop: "15px",
          padding: "10px",
          backgroundColor: "#d3f9d8",
          borderRadius: "5px",
          fontSize: "13px",
          lineHeight: "1.6",
        }}
      >
        <p style={{ margin: "5px 0", fontWeight: "bold", color: "#2b8a3e" }}>
          ✅ 优化效果：
        </p>
        <ul style={{ margin: "5px 0", paddingLeft: "20px" }}>
          <li>
            点击按钮 1，<strong>只有按钮 1</strong> 重新渲染
          </li>
          <li>
            点击按钮 2，<strong>只有按钮 2</strong> 重新渲染
          </li>
          <li>
            <code>useCallback</code> 缓存了函数引用，只有依赖项变化时才重新创建
          </li>
          <li>
            配合 <code>React.memo</code>，子组件避免了不必要的重新渲染
          </li>
          <li>打开控制台查看日志对比</li>
        </ul>
      </div>
    </div>
  );
};
