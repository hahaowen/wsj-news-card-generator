// NewsCard.jsx - 华尔街日报风格新闻卡片
// 尺寸：460x586px

// WSJ 颜色常量
const COLORS = {
  gold: '#c4a052',
  dark: '#1a1a1a',
  gray: '#333333',
  lightGray: '#666666',
  cream: '#faf8f5',
};

function NewsCard({
  category = "财经",
  title = "投资者静待美联储利率决策 市场预期保持谨慎",
  subtitle = "华尔街三大指数小幅上涨 投资者关注经济数据信号",
  summary = "投资者在美国联邦储备委员会利率决策公布前保持谨慎态度。标准普尔500指数上涨0.5%，美国国债收益率小幅回落。市场分析师认为，美联储本次会议可能维持当前利率水平不变。",
  author = "陈建国",
  date = "2026年3月15日",
  source = "华尔街日报",
  image = null,
  imageCaption = null
}) {
  return (
    <div
      id="wsj-news-card"
      className="w-[460px] h-[586px] p-4 flex flex-col relative overflow-hidden"
      style={{ fontFamily: 'Merriweather, Georgia, serif', backgroundColor: COLORS.cream }}
    >
      {/* 顶部金色装饰线 */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: COLORS.gold }} />

      {/* 分类标签 - 顶部间距10px（从金色线算起） */}
      <div style={{ marginTop: '10px', marginBottom: '10px' }}>
        <span className="inline-block text-[15px] font-bold tracking-widest uppercase" style={{ color: COLORS.gold }}>
          {category}
        </span>
      </div>

      {/* 主标题 - 间距10px */}
      <h1 className="text-[28px] font-serif leading-tight text-justify" style={{ color: COLORS.dark, margin: 0, marginBottom: '10px' }}>
        {title}
      </h1>

      {/* 副标题容器 - 间距10px */}
      <div style={{ margin: 0, marginBottom: '10px' }}>
        {subtitle && (
          <p className="text-lg font-serif italic text-justify" style={{ color: COLORS.lightGray, margin: 0 }}>
            {subtitle}
          </p>
        )}
      </div>

      {/* 金色分隔线 - 间距10px */}
      <div className="w-12 h-0.5" style={{ backgroundColor: COLORS.gold, margin: 0, marginBottom: '10px' }} />

      {/* 特色图片（可选） */}
      {image && (
        <div className="w-full h-[100px]" style={{ margin: 0, marginBottom: '10px' }}>
          <img
            src={image}
            alt={imageCaption || title}
            className="w-full h-full object-cover"
          />
          {imageCaption && (
            <p className="text-sm" style={{ color: COLORS.lightGray, marginTop: '2px' }}>
              {imageCaption}
            </p>
          )}
        </div>
      )}

      {/* 正文摘要 */}
      <div className="flex-1" style={{ marginBottom: '5px' }}>
        <p className="text-xl leading-relaxed text-justify" style={{ color: COLORS.gray, margin: 0 }}>
          {summary}
        </p>
      </div>

      {/* 底部区域 */}
      <div className="flex items-center justify-between" style={{ paddingTop: '8px', paddingBottom: '8px', borderTop: '1px solid #e5e4e7', margin: 0 }}>
        {/* 作者 */}
        <div className="text-sm" style={{ color: COLORS.gray }}>
          <span className="font-semibold" style={{ color: COLORS.dark }}>{author}</span>
        </div>

        {/* 日期和来源 */}
        <div className="text-sm" style={{ color: COLORS.lightGray }}>
          {date} · 新闻资讯
        </div>
      </div>

      {/* 底部金色装饰线 */}
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: COLORS.gold }} />

      {/* NEWS Logo 标识 - 位于底部区域与金色分割线之间 */}
      <div className="absolute" style={{ bottom: '8px', right: '16px' }}>
        <span className="font-serif text-sm font-bold tracking-wider" style={{ color: COLORS.gold }}>
          NEWS
        </span>
      </div>
    </div>
  );
}

export default NewsCard;
