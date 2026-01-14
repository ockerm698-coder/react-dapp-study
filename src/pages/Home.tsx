import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../routers";
import { useImmer } from "@hooks/useImmer";

/**
 * 首页组件
 *
 * 作用：应用的主页面，展示导航链接到各个功能页面
 */
export const Home = () => {
  const [data, setData] = useImmer({ a: 1 });

  // 演示 useEffect 的使用
  useEffect(() => {
    setData({ a: 2 });
    // setData((draft) => {
    //   draft.a = 1;
    // });
    console.log("useEffect 中的 data:", data);
  }, []); // 空依赖数组，只在组件挂载时执行一次
  // setData((draft) => {
  //   draft.a = 1;
  // });

  console.log("render, data:", data);

  return (
    <div
      style={{
        padding: "40px",
        textAlign: "center",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <h1 style={{ color: "#333", marginBottom: "20px" }}>React DApp Study</h1>

      <p style={{ color: "#666", marginBottom: "40px", fontSize: "16px" }}>
        React 学习演示项目
      </p>

      {/* 导航链接区域 */}
      <div style={{ marginTop: "30px" }}>
        {/* 使用 Link 组件进行客户端路由跳转，不会刷新页面 */}
        <Link
          to={ROUTES.CALLBACK_DEMO}
          style={{
            padding: "15px 30px",
            backgroundColor: "#228be6",
            color: "white",
            textDecoration: "none",
            borderRadius: "8px",
            fontSize: "16px",
            display: "inline-block",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#1c7ed6";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#228be6";
          }}
        >
          查看 useCallback 演示
        </Link>
      </div>

      {/* 可以添加更多导航链接 */}
      {/*
      <div style={{ marginTop: '20px' }}>
        <Link to="/another-demo" style={{ ... }}>
          其他演示
        </Link>
      </div>
      */}
    </div>
  );
};
