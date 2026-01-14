import { WithoutCallback } from "./WithoutCallback";
import { WithCallback } from "./WithCallback";

export const CallbackDemo = () => {
  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px 20px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333", marginBottom: "10px" }}>
        useCallback 性能优化对比演示
      </h1>

      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "10px",
          border: "1px solid #dee2e6",
        }}
      >
        <h3 style={{ margin: "0 0 10px 0", color: "#495057" }}>📌 测试说明</h3>
        <p style={{ margin: "5px 0", color: "#6c757d", lineHeight: "1.8" }}>
          打开浏览器<strong>开发者工具 → Console</strong>
          ，然后点击下面的按钮，观察控制台日志输出
        </p>
        <p style={{ margin: "5px 0", color: "#6c757d", lineHeight: "1.8" }}>
          对比两种实现方式的<strong>子组件重新渲染次数</strong>差异
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
          gap: "30px",
          marginBottom: "30px",
        }}
      >
        <WithoutCallback />
        <WithCallback />
      </div>

      <div
        style={{
          padding: "20px",
          backgroundColor: "#e7f5ff",
          borderRadius: "10px",
          border: "2px solid #339af0",
        }}
      >
        <h3 style={{ margin: "0 0 15px 0", color: "#1864ab" }}>
          💡 知识点总结
        </h3>

        <div style={{ marginBottom: "15px" }}>
          <h4 style={{ color: "#1971c2", margin: "10px 0 5px 0" }}>
            useCallback 的作用
          </h4>
          <p style={{ margin: "5px 0", lineHeight: "1.6", color: "#364fc7" }}>
            缓存函数引用，避免每次渲染时创建新的函数对象。
          </p>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <h4 style={{ color: "#1971c2", margin: "10px 0 5px 0" }}>使用场景</h4>
          <ul
            style={{
              margin: "5px 0",
              paddingLeft: "20px",
              lineHeight: "1.8",
              color: "#364fc7",
            }}
          >
            <li>
              函数作为 props 传递给用 <code>React.memo</code> 包裹的子组件
            </li>
            <li>函数作为其他 Hook 的依赖项（如 useEffect、useMemo）</li>
            <li>创建开销较大的函数</li>
          </ul>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <h4 style={{ color: "#1971c2", margin: "10px 0 5px 0" }}>语法</h4>
          <pre
            style={{
              backgroundColor: "#1e1e1e",
              color: "#d4d4d4",
              padding: "15px",
              borderRadius: "8px",
              overflow: "auto",
              fontSize: "13px",
              lineHeight: "1.5",
            }}
          >
            {`const memoizedCallback = useCallback(
  () => {
    // 你的函数逻辑
    doSomething(a, b);
  },
  [a, b] // 依赖项数组
);`}
          </pre>
        </div>

        <div>
          <h4 style={{ color: "#1971c2", margin: "10px 0 5px 0" }}>注意事项</h4>
          <ul
            style={{
              margin: "5px 0",
              paddingLeft: "20px",
              lineHeight: "1.8",
              color: "#364fc7",
            }}
          >
            <li>只有在确实需要优化性能时才使用，过度使用反而增加代码复杂度</li>
            <li>依赖项数组要准确，避免闭包陷阱</li>
            <li>
              建议使用函数式更新（如 <code>setState(prev {"=>"} prev + 1)</code>
              ）减少依赖项
            </li>
            <li>
              需要配合 <code>React.memo</code> 才能真正避免子组件重新渲染
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
