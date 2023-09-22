require('./world')

// 引用 .css 文件之前，先调用 style-loader 和 css-loader（先写 style 后写 css）
// require('style-loader!css-loader!./style.css') // 可以不在这里写 loader ，放到 webpack.config.js
require('../css/style.css')

function hello(str) {
  console.log('hello world !!!')
  alert(str)
}

hello('hello world。。。')
