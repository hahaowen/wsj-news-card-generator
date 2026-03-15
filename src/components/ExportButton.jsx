// ExportButton.jsx - 导出按钮组件
// 使用 html2canvas 导出卡片为 PNG

import { useState } from 'react';
import html2canvas from 'html2canvas';

function ExportButton({ cardId = 'wsj-news-card', filename = 'wsj-news-card.png' }) {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    const element = document.getElementById(cardId);

    if (!element) {
      alert('找不到要导出的卡片元素');
      return;
    }

    setLoading(true);

    try {
      // 等待字体加载
      await document.fonts.ready;

      // 强制等待布局完成
      await new Promise(resolve => setTimeout(resolve, 100));

      // 获取元素尺寸
      const elementWidth = 460;
      const elementHeight = 586;

      // 查找并保存父元素的 transform
      const scaleContainer = element.parentElement;
      const originalTransform = scaleContainer?.style.transform || '';

      // 临时移除 transform
      if (scaleContainer) {
        scaleContainer.style.transform = 'none';
      }

      // 使用 html2canvas 捕获
      const canvas = await html2canvas(element, {
        scale: 1,
        width: elementWidth,
        height: elementHeight,
        backgroundColor: '#faf8f5',
        useCORS: true,
        logging: false,
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.getElementById(cardId);
          if (clonedElement && clonedElement.parentElement) {
            clonedElement.parentElement.style.transform = 'none';
          }
        }
      });

      // 恢复 transform
      if (scaleContainer) {
        scaleContainer.style.transform = originalTransform;
      }

      // 转换为图片并下载
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = filename;
      link.href = dataUrl;
      link.click();

    } catch (error) {
      console.error('导出失败:', error);
      alert('导出失败，请重试: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={loading}
      className="group relative inline-flex items-center gap-2 bg-[#c4a052] hover:bg-[#a68b3d] text-white font-serif font-medium py-3 px-8 rounded-sm transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
    >
      {/* 图标 */}
      <svg
        className={`w-5 h-5 ${loading ? 'animate-spin' : 'group-hover:scale-110 transition-transform'}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        {loading ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        )}
      </svg>

      {/* 文字 */}
      <span>
        {loading ? '导出中...' : '导出 PNG'}
      </span>

      {/* 悬停时的装饰线 */}
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300" />
    </button>
  );
}

export default ExportButton;
