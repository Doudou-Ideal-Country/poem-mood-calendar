/**
 * 工具函数：为每天生成独特的柔和背景色
 * 保持季节主题和温柔、明媚的风格
 */

// 定义季节性的基础色调范围 (HSL格式: Hue, Saturation, Lightness)
const seasonHueRanges = {
  winter: { min: 180, max: 240 }, // 蓝绿色调，代表冬季的寒冷
  spring: { min: 60, max: 120 },  // 绿色调，代表春季的生机
  summer: { min: 180, max: 240 }, // 蓝色调，代表夏季的清凉
  autumn: { min: 30, max: 60 }    // 黄橙色调，代表秋季的温暖
};

/**
 * 将HSL值转换为十六进制颜色
 */
function hslToHex(h: number, s: number, l: number): string {
  // 将HSL值标准化到0-1范围内
  h = h / 360;
  s = s / 100;
  l = l / 100;

  // HSL to RGB 转换算法
  let r, g, b;

  if (s === 0) {
    r = g = b = l; // 灰度
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  // 将RGB值转换为十六进制
  const toHex = (x: number) => {
    const hex = Math.round(x * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * 根据日期和季节生成独特的柔和背景色
 * @param date 日期字符串 (YYYY-MM-DD)
 * @param season 季节名称 ('winter', 'spring', 'summer', 'autumn')
 * @returns 柔和的背景色 (十六进制格式)
 */
export function generateSoftBackgroundColor(date: string, season: 'winter' | 'spring' | 'summer' | 'autumn'): string {
  // 将日期转换为数字，用于生成唯一颜色
  const dateNum = new Date(date).getTime();
  
  // 获取季节的色调范围
  const hueRange = seasonHueRanges[season];
  
  // 使用日期数字生成色调，确保在季节范围内
  const hue = (dateNum % (hueRange.max - hueRange.min)) + hueRange.min;
  
  // 生成柔和的饱和度 (较低的饱和度产生更柔和的颜色)
  const saturation = 30 + (dateNum % 20); // 30-50% 饱和度，保持柔和
  
  // 生成明亮的亮度 (较高的亮度产生明亮的颜色)
  const lightness = 80 + (dateNum % 15); // 80-95% 亮度，保持明亮温柔
  
  return hslToHex(hue, saturation, lightness);
}

/**
 * 根据月份获取季节
 * @param month 月份 (1-12)
 * @returns 季节名称
 */
export function getSeasonForMonth(month: number): 'winter' | 'spring' | 'summer' | 'autumn' {
  if (month === 12 || month === 1 || month === 2) {
    return 'winter';
  } else if (month >= 3 && month <= 5) {
    return 'spring';
  } else if (month >= 6 && month <= 8) {
    return 'summer';
  } else {
    return 'autumn';
  }
}

/**
 * 生成渐变背景色对 (主色和辅色)
 * @param date 日期字符串
 * @param season 季节
 * @returns 包含主色和辅色的对象
 */
export function generateGradientColors(date: string, season: 'winter' | 'spring' | 'summer' | 'autumn') {
  const primaryColor = generateSoftBackgroundColor(date, season);
  
  // 生成一个稍微不同的颜色作为渐变的第二色
  const dateNum = new Date(date).getTime();
  const hueRange = seasonHueRanges[season];
  const hue = (dateNum % (hueRange.max - hueRange.min)) + hueRange.min;
  const saturation = 25 + (dateNum % 25); // 稍微不同的饱和度
  const lightness = 75 + (dateNum % 20); // 稍微不同的亮度
  
  const secondaryColor = hslToHex(hue, saturation, lightness);
  
  return { primary: primaryColor, secondary: secondaryColor };
}