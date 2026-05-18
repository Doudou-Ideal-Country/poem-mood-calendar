// seasonalThemes.ts - 主题配置文件

// 定义主题接口
interface Theme {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  accent: string;
}

// 定义季节性主题
export const getThemeForMonth = (month: number): Theme => {
  // 月份从1-12，转换为数组索引0-11
  const themes = [
    winterTheme, // 1月 - 冬季主题
    winterTheme, // 2月 - 冬季主题
    springTheme, // 3月 - 春季主题
    springTheme, // 4月 - 春季主题
    springTheme, // 5月 - 春季主题
    summerTheme, // 6月 - 夏季主题
    summerTheme, // 7月 - 夏季主题
    summerTheme, // 8月 - 夏季主题
    autumnTheme, // 9月 - 秋季主题
    autumnTheme, // 10月 - 秋季主题
    autumnTheme, // 11月 - 秋季主题
    winterTheme  // 12月 - 冬季主题
  ];

  // 将月份(1-12)转换为数组索引(0-11)
  const index = month - 1;
  return themes[index] || winterTheme; // 默认返回冬季主题
};

// 冬季主题
export const winterTheme = {
  primary: '#E3F2FD',    // 浅蓝色
  secondary: '#BBDEFB',  // 稍深的蓝色
  background: '#E8F5E8', // 浅绿色背景
  text: '#000000',       // 黑色文字
  accent: '#90CAF9'      // 强调色
};

// 春季主题
export const springTheme = {
  primary: '#C8E6C9',    // 浅绿色
  secondary: '#A5D6A7',  // 稍深的绿色
  background: '#E8F5E8', // 浅绿色背景
  text: '#000000',       // 黑色文字
  accent: '#81C784'      // 强调色
};

// 夏季主题
export const summerTheme = {
  primary: '#E3F2FD',    // 浅蓝色
  secondary: '#BBDEFB',  // 稍深的蓝色
  background: '#E1F5FE', // 浅蓝色背景
  text: '#000000',       // 黑色文字
  accent: '#4FC3F7'      // 强调色
};

// 秋季主题
export const autumnTheme = {
  primary: '#FFF3E0',    // 浅橙色
  secondary: '#FFE0B2',  // 稍深的橙色
  background: '#FFF8E1', // 浅黄色背景
  text: '#000000',       // 黑色文字
  accent: '#FFB74D'      // 强调色
};

// 生日主题
export const birthdayTheme = {
  primary: '#F8BBD0',    // 粉色
  secondary: '#F48FB1',  // 稍深的粉色
  background: '#FCE4EC', // 浅粉色背景
  text: '#000000',       // 黑色文字
  accent: '#F06292'      // 强调色
};