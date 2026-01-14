import React from 'react';

/**
 * Footer 组件
 *
 * 页面底部组件，包含：
 * - 版权信息
 * - 链接导航
 * - 社交媒体链接（可选）
 *
 * 使用 Tailwind CSS 实现响应式 Footer
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white/65 pt-12 pb-6 mt-auto">
      <div className="max-w-screen-xl mx-auto px-6">
        {/* 链接区域 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="flex flex-col">
            <h4 className="text-white text-base font-semibold mb-4">关于我们</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              <li>
                <a href="#about" className="text-white/65 hover:text-primary transition-colors duration-300 text-sm">
                  公司简介
                </a>
              </li>
              <li>
                <a href="#team" className="text-white/65 hover:text-primary transition-colors duration-300 text-sm">
                  团队成员
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/65 hover:text-primary transition-colors duration-300 text-sm">
                  联系我们
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="text-white text-base font-semibold mb-4">产品</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              <li>
                <a href="#features" className="text-white/65 hover:text-primary transition-colors duration-300 text-sm">
                  功能特性
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-white/65 hover:text-primary transition-colors duration-300 text-sm">
                  价格方案
                </a>
              </li>
              <li>
                <a href="#docs" className="text-white/65 hover:text-primary transition-colors duration-300 text-sm">
                  文档
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="text-white text-base font-semibold mb-4">支持</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              <li>
                <a href="#help" className="text-white/65 hover:text-primary transition-colors duration-300 text-sm">
                  帮助中心
                </a>
              </li>
              <li>
                <a href="#faq" className="text-white/65 hover:text-primary transition-colors duration-300 text-sm">
                  常见问题
                </a>
              </li>
              <li>
                <a href="#community" className="text-white/65 hover:text-primary transition-colors duration-300 text-sm">
                  社区
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 版权信息 */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 flex-wrap">
          <p className="m-0 text-sm">
            © {currentYear} React DApp. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#github"
              className="text-white/65 hover:text-primary transition-colors duration-300 text-sm"
              aria-label="GitHub"
            >
              GitHub
            </a>
            <a
              href="#twitter"
              className="text-white/65 hover:text-primary transition-colors duration-300 text-sm"
              aria-label="Twitter"
            >
              Twitter
            </a>
            <a
              href="#discord"
              className="text-white/65 hover:text-primary transition-colors duration-300 text-sm"
              aria-label="Discord"
            >
              Discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
