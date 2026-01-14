const path = require('path');

// resolve 函数：生成绝对路径的快捷方式
// __dirname 是当前文件所在目录（config/webpack/）
// 通过 '../' 回到项目根目录，再拼接传入的路径
// 例如: resolve('src') 会返回 /Users/xxx/项目目录/src 的完整路径
const resolve = (dir) => path.resolve(__dirname, '../', dir);

module.exports = {
  resolve
};
