import { Link } from "react-router-dom";
import { ROUTES } from "@/routers";

/**
 * 404 页面未找到组件
 *
 * 作用：当用户访问不存在的路由时显示
 *
 * 使用场景：
 * - 路由配置中的 404 兜底页面
 * - 资源不存在时的错误提示
 * - 用户输入错误路径时的友好提示
 */

/**
 * PageNotFound 组件属性
 */
interface PageNotFoundProps {
  /**
   * 主标题文本
   * @default "404"
   */
  title?: string;
  /**
   * 描述信息
   * @default "抱歉，您访问的页面不存在"
   */
  message?: string;
  /**
   * 返回按钮文本
   * @default "返回首页"
   */
  buttonText?: string;
  /**
   * 返回路径
   * @default ROUTES.HOME
   */
  backTo?: string;
}

/**
 * PageNotFound 组件
 *
 * @example
 * ```tsx
 * // 基础使用（在路由配置中）
 * <Route path="*" element={<PageNotFound />} />
 *
 * // 自定义文本
 * <PageNotFound
 *   title="403"
 *   message="抱歉，您没有权限访问此页面"
 *   buttonText="返回上一页"
 * />
 * ```
 */
export const PageNotFound = ({
  title = "404",
  message = "抱歉，您访问的页面不存在",
  buttonText = "返回首页",
  backTo = ROUTES.HOME,
}: PageNotFoundProps) => {
  // 容器样式
  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    padding: "40px",
    textAlign: "center",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: "#f8f9fa",
  };

  // 标题样式
  const titleStyle: React.CSSProperties = {
    fontSize: "120px",
    fontWeight: "bold",
    color: "#228be6",
    margin: 0,
    lineHeight: 1,
  };

  // 消息样式
  const messageStyle: React.CSSProperties = {
    fontSize: "24px",
    color: "#495057",
    marginTop: "20px",
    marginBottom: "40px",
  };

  // 链接样式
  const linkStyle: React.CSSProperties = {
    padding: "15px 40px",
    backgroundColor: "#228be6",
    color: "white",
    textDecoration: "none",
    borderRadius: "8px",
    fontSize: "16px",
    display: "inline-block",
    transition: "background-color 0.3s ease",
    fontWeight: 500,
  };

  // 额外信息样式
  const hintStyle: React.CSSProperties = {
    marginTop: "30px",
    fontSize: "14px",
    color: "#868e96",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>{title}</h1>
      <p style={messageStyle}>{message}</p>
      <Link
        to={backTo}
        style={linkStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#1c7ed6";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#228be6";
        }}
      >
        {buttonText}
      </Link>
      <div style={hintStyle}>如果您认为这是一个错误，请联系网站管理员</div>
    </div>
  );
};
