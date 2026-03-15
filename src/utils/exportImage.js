// exportImage.js - 导出图片工具函数
import html2canvas from 'html2canvas';

export async function exportToImage(elementId, filename = 'wsj-news-card.png') {
  const element = document.getElementById(elementId);

  if (!element) {
    throw new Error('找不到要导出的元素');
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // 提高分辨率
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false,
    });

    // 创建下载链接
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();

    return true;
  } catch (error) {
    console.error('导出图片失败:', error);
    throw error;
  }
}
