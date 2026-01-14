/**
 * Loading 组件
 *
 * 作用：显示加载中状态的通用组件
 *
 * 使用场景：
 * - 页面或组件加载时显示加载状态
 * - 异步请求等待时的过渡效果
 * - 路由切换时的加载指示器
 */

/**
 * Loading 组件属性
 */
interface LoadingProps {
  /**
   * 加载提示文本
   * @default "加载中..."
   */
  text?: string;
  /**
   * 加载器大小
   * @default "medium"
   */
  size?: "small" | "medium" | "large";
  /**
   * 是否全屏显示
   * @default false
   */
  fullScreen?: boolean;
}

/**
 * Loading 组件
 *
 * @example
 * ```tsx
 * // 基础使用
 * <Loading />
 *
 * // 自定义文本
 * <Loading text="数据加载中..." />
 *
 * // 大尺寸
 * <Loading size="large" />
 *
 * // 全屏加载
 * <Loading fullScreen />
 * ```
 */
export const Loading = ({ text = "加载中🚀...", size = "medium", fullScreen = false }: LoadingProps) => {
  // 根据 size 确定加载器尺寸
  const spinnerSize = {
    small: 24,
    medium: 40,
    large: 60,
  }[size];

  // 根据 size 确定边框宽度
  const borderWidth = {
    small: 2,
    medium: 3,
    large: 4,
  }[size];

  // 容器样式
  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    ...(fullScreen
      ? {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        zIndex: 9999,
      }
      : {
        padding: "40px",
      }),
  };

  // 加载器样式
  const spinnerStyle: React.CSSProperties = {
    width: `${spinnerSize}px`,
    height: `${spinnerSize}px`,
    border: `${borderWidth}px solid #f3f3f3`,
    borderTop: `${borderWidth}px solid #228be6`,
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  };

  // 文本样式
  const textStyle: React.CSSProperties = {
    color: "#666",
    fontSize: size === "small" ? "14px" : size === "large" ? "18px" : "16px",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  };

  return (
    <>
      {/* 内联样式的 keyframes 动画 */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>

      <div style={containerStyle}>
        <div style={spinnerStyle} />
        <div style={textStyle}>{text}</div>
      </div>
    </>
  );
};
