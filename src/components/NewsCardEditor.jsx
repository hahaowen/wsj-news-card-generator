// NewsCardEditor.jsx - 新闻卡片编辑器
// 左侧表单 + 右侧实时预览

import { useState, useRef } from 'react';
import NewsCard from './NewsCard';
import ExportButton from './ExportButton';

// 预设模板数据（中文）
const TEMPLATES = [
  {
    id: 'finance',
    name: '财经要闻',
    category: '财经',
    title: '央行释放货币政策信号 利率调整进入观察期',
    subtitle: '货币政策委员会表示将根据经济数据灵活调整政策力度',
    summary: '中国人民银行货币政策委员会召开2026年第一季度例会。会议强调，将继续实施稳健的货币政策，保持流动性合理充裕，为经济高质量发展提供适宜的货币金融环境。',
    author: '李明',
    date: '2026年3月15日',
    source: '华尔街日报中文网'
  },
  {
    id: 'tech',
    name: '科技前沿',
    category: '科技',
    title: '人工智能浪潮席卷各行各业 传统产业加速数字化转型',
    subtitle: 'AI技术应用场景持续扩展 企业争相布局智能化升级',
    summary: '随着人工智能技术的快速发展，越来越多的企业开始将AI技术应用于生产管理和客户服务。从智能客服到预测性维护，AI正在重塑传统产业的运营模式。',
    author: '王芳',
    date: '2026年3月14日',
    source: '华尔街日报中文网'
  },
  {
    id: 'global',
    name: '全球经济',
    category: '全球',
    title: '国际贸易格局深刻变化 新兴市场展现增长韧性',
    subtitle: '全球供应链重构加速 区域合作成为新趋势',
    summary: '在全球经济复苏分化的背景下，新兴市场表现出较强的发展韧性。亚洲、非洲和拉美地区的经济增长预期普遍高于发达经济体，区域贸易协定频签彰显合作意愿。',
    author: '张伟',
    date: '2026年3月13日',
    source: '华尔街日报中文网'
  },
  {
    id: 'energy',
    name: '能源观察',
    category: '能源',
    title: '清洁能源投资再创新高 光伏风电成投资热点',
    subtitle: '全球能源转型提速 新能源产业链迎来黄金发展期',
    summary: '全球清洁能源投资在去年达到历史新高，其中光伏和风电项目最受资本青睐。储能技术的突破和成本下降进一步推动了可再生能源的规模化应用。',
    author: '刘静',
    date: '2026年3月12日',
    source: '华尔街日报中文网'
  },
  {
    id: 'property',
    name: '房产市场',
    category: '房产',
    title: '房地产市场政策持续优化 刚需改善需求稳步释放',
    subtitle: '多地出台稳楼市举措 市场预期逐步改善',
    summary: '随着一系列稳定房地产市场的政策持续发力，市场信心得到有效恢复。多地成交量出现回升态势，刚需和改善型需求成为市场主要支撑力量。',
    author: '赵强',
    date: '2026年3月11日',
    source: '华尔街日报中文网'
  }
];

// 默认表单数据（中文）
const DEFAULT_DATA = {
  category: '财经',
  title: '投资者静待美联储利率决策 市场预期保持谨慎',
  subtitle: '华尔街三大指数小幅上涨 投资者关注经济数据信号',
  summary: '投资者在美国联邦储备委员会利率决策公布前保持谨慎态度。标准普尔500指数上涨0.5%，美国国债收益率小幅回落。市场分析师认为，美联储本次会议可能维持当前利率水平不变。',
  author: '李明',
  date: '2026年3月15日',
  source: '华尔街日报中文网',
  image: null,
  imageCaption: ''
};

function NewsCardEditor() {
  const [formData, setFormData] = useState(DEFAULT_DATA);
  const [isDragging, setIsDragging] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState(null);
  const fileInputRef = useRef(null);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setActiveTemplate(null); // 清除模板选中状态
  };

  // 选择模板
  const selectTemplate = (template) => {
    setFormData({
      ...template,
      image: null,
      imageCaption: ''
    });
    setActiveTemplate(template.id);
  };

  // 重置表单
  const resetForm = () => {
    setFormData(DEFAULT_DATA);
    setActiveTemplate(null);
  };

  const handleImageUpload = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({ ...prev, image: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleImageUpload(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    handleImageUpload(file);
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, image: null, imageCaption: '' }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
      {/* 模板选择器 */}
      <div className="bg-white border-b border-gray-200 py-4 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-[#333333] uppercase tracking-wider">
              选择模板
            </h3>
            <button
              onClick={resetForm}
              className="text-xs text-[#c4a052] hover:text-[#a68b3d] transition-colors"
            >
              重置表单
            </button>
          </div>
          <div className="flex gap-2 md:gap-3 flex-wrap">
            {TEMPLATES.map((template) => (
              <button
                key={template.id}
                onClick={() => selectTemplate(template)}
                className={`
                  px-4 py-2 rounded-sm text-sm font-serif transition-all duration-200
                  ${activeTemplate === template.id
                    ? 'bg-wsj-gold text-white shadow-md'
                    : 'bg-gray-100 text-[#333333] hover:bg-[#c4a052]/10 hover:text-[#c4a052] border border-gray-200'
                  }
                `}
              >
                {template.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 p-2 lg:p-8 flex-1 h-[calc(100vh-180px)] lg:h-auto">
        {/* 左侧：表单编辑区域 */}
        <div className="w-full lg:w-[400px] flex-shrink-0">
          <div className="bg-white rounded shadow-sm p-4 md:p-6">
            <h2 className="text-xl font-serif text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
              编辑新闻卡片
            </h2>

            <div className="space-y-4 md:space-y-5">
              {/* 分类 */}
              <div>
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                  分类
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#c4a052] focus:ring-1 focus:ring-[#c4a052] font-serif"
                  placeholder="例如: 财经"
                />
              </div>

              {/* 标题 */}
              <div>
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                  标题
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold font-serif"
                  placeholder="输入新闻标题"
                />
              </div>

              {/* 副标题 */}
              <div>
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                  副标题
                </label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => handleChange('subtitle', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold font-serif italic"
                  placeholder="输入副标题（可选）"
                />
              </div>

              {/* 摘要 */}
              <div>
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                  摘要
                </label>
                <textarea
                  value={formData.summary}
                  onChange={(e) => handleChange('summary', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold font-serif resize-none"
                  rows={4}
                  placeholder="输入新闻摘要"
                />
              </div>

              {/* 作者 */}
              <div>
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                  作者
                </label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => handleChange('author', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold font-serif"
                  placeholder="例如: 李明"
                />
              </div>

              {/* 日期 */}
              <div>
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                  日期
                </label>
                <input
                  type="text"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold font-serif"
                  placeholder="例如: 2026年3月15日"
                />
              </div>

              {/* 图片上传 */}
              <div>
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                  特色图片
                </label>

                {formData.image ? (
                  <div className="relative border border-gray-200 rounded p-2">
                    <img
                      src={formData.image}
                      alt="预览"
                      className="w-full h-32 object-cover rounded"
                    />
                    <button
                      onClick={removeImage}
                      className="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600"
                    >
                      移除
                    </button>
                    <input
                      type="text"
                      value={formData.imageCaption}
                      onChange={(e) => handleChange('imageCaption', e.target.value)}
                      className="w-full mt-2 px-2 py-1 text-sm border border-gray-200 rounded"
                      placeholder="图片说明（可选）"
                    />
                  </div>
                ) : (
                  <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => fileInputRef.current?.click()}
                    className={`
                      border-2 border-dashed rounded p-6 text-center cursor-pointer transition-colors
                      ${isDragging
                        ? 'border-wsj-gold bg-wsj-gold/5'
                        : 'border-gray-300 hover:border-wsj-gold hover:bg-wsj-gold/5'
                      }
                    `}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <div className="text-wsj-light-gray">
                      <p className="text-sm mb-1">拖拽图片到这里，或点击上传</p>
                      <p className="text-xs">支持 JPG、PNG 格式</p>
                    </div>
                  </div>
                )}
              </div>

              {/* 导出按钮 */}
              <div className="pt-4 border-t border-gray-200">
                <ExportButton />
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：实时预览区域 */}
        <div className="flex-1 overflow-auto min-h-[300px] lg:min-h-0">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-[#333333] uppercase tracking-wider">
              实时预览
            </h3>
          </div>

          {/* 预览卡片 - 原始尺寸显示 */}
          <div className="bg-gray-100 p-2 md:p-8 rounded flex justify-center overflow-auto">
            <NewsCard {...formData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsCardEditor;
