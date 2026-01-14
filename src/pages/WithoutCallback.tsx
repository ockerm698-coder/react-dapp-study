import { useState, memo } from "react";

// 子组件：用 memo 包裹，只有 props 变化时才重新渲染
const Button = memo(
  ({ onClick, children }: { onClick: () => void; children: string }) => {
    console.log(`🔴 [WithoutCallback] 渲染子组件: ${children}`);

    return (
      <button
        onClick={onClick}
        style={{
          padding: "10px 20px",
          margin: "5px",
          backgroundColor: "#ff6b6b",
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

export const WithoutCallback = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  console.log("🔴 [WithoutCallback] 父组件渲染");

  // ❌ 没有使用 useCallback
  // 每次父组件 re-render，这个函数都会重新创建（新的引用）
  const increment1 = () => {
    setCount1(count1 + 1);
  };

  // ❌ 没有使用 useCallback
  const increment2 = () => {
    setCount2(count2 + 1);
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "2px solid #ff6b6b",
        borderRadius: "10px",
        marginBottom: "20px",
      }}
    >
      <h2 style={{ color: "#ff6b6b", marginTop: 0 }}>❌ 不使用 useCallback</h2>

      <div
        style={{
          backgroundColor: "#fff5f5",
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
          backgroundColor: "#ffe0e0",
          borderRadius: "5px",
          fontSize: "13px",
          lineHeight: "1.6",
        }}
      >
        <p style={{ margin: "5px 0", fontWeight: "bold", color: "#c92a2a" }}>
          ⚠️ 问题：
        </p>
        <ul style={{ margin: "5px 0", paddingLeft: "20px" }}>
          <li>
            点击任意按钮，<strong>两个</strong>子组件都会重新渲染
          </li>
          <li>
            因为每次父组件渲染，<code>increment1</code> 和{" "}
            <code>increment2</code> 都是新的函数引用
          </li>
          <li>
            即使用了 <code>React.memo</code>，子组件仍然重新渲染（props 变了）
          </li>
          <li>打开控制台查看日志</li>
        </ul>
      </div>
    </div>
  );
};
