const path = require('path')
const htmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
  // context 是默认的路径（上下文路径，默认不写即可）
  // context: '',

  // 打包为开发模式
  mode: 'development',

  // 简易打包入口和出口
  // entry: './src/js/hello.js',
  // output: {
  //   path: __dirname + '/dist',
  //   filename: 'hello.js'
  // },

  // 入口配置的对象中，属性为输出的js文件名，属性值为入口文件
  // entry: ['./src/js/hello.js', './src/js/main.js'],
  entry: {
    // 入口文件，从项目根目录指定
    hello: './src/js/hello.js',
    a: './src/js/a.js',
    b: './src/js/b.js',
    c: './src/js/c.js'
  },

  output: {
    // 输出路径和文件名，使用 path 模块 resolve 方法将输出路径解析为绝对路径
    // 将js文件打包到 dist/js 的目录
    path: path.resolve(__dirname, './dist'),

    // 使用 [name] 打包出来的js文件会分别按照入口文件配置的属性来命名
    filename: 'js/[name].js'
    // filename: 'js/[name]-[hash]-[chunkhash].js'

    // 打包之后，绝对地址的前缀就会加以下的网址（线上网址）
    // publicPath: 'http://cdn.com/'
  },

  // 打包配置
  module: {
    rules: [
      {
        // 正则表达式，表示.css后缀的文件
        test: /\.css$/,

        // 针对css文件使用的loader，注意有先后顺序，数组项越靠后越先执行
        use: ['style-loader', 'css-loader']
      }
    ]
  },

  // 打包 .html 文件，可以调用打包之后，生成的不同哈希版本的文件（ js/[name]-[hash]-[chunkhash].js ）
  plugins: [
    new htmlWebpackPlugin({
      // 需要打包的 .html 文件，打包至 dist 文件夹（打包路径由上面的 output 属性决定的）
      // 上下文路径，默认指代根目录的 index.html
      template: 'index.html',

      // 打包之后的文件名
      filename: 'index.html',
      // filename: 'index-[hash].html',

      // 打包之后的文件，里面的引用标签 <script> 放在哪个位置（这里是放在身体部）
      inject: 'body', // true | false | head | body （默认不写就是 true | body）

      // webpack 传参给打包之后的 .html 文件
      title: 'js/hello.js', // 变相默认引入的 script 标签的直接内容（参考 index.html ）
      date: new Date(),

      // 打包之后，处理代码
      minify: {
        // 删除注释
        removeComments: true,

        // 删除空格
        collapseWhitespace: true
      },

      // 只调用打包后 dist 文件夹里面的 hello.js
      chunks: ['hello']
    }),

    // 生成多页面
    new htmlWebpackPlugin({
      // 引入了两个打包后的文件 hello.js 和 a.js
      template: 'index.html',
      filename: 'a.html',
      title: 'js/hello.js', // 变相默认引入的 script 标签的直接内容（参考 index.html ）

      // 排除 b c 文件后，加载其余的文件（就是加载 a 和 hello）
      excludeChunks: ['b', 'c']
    }),
    new htmlWebpackPlugin({
      // 引入了两个打包后的文件 hello.js 和 b.js
      template: 'index.html',
      filename: 'b.html',
      title: 'js/hello.js', // 变相默认引入的 script 标签的直接内容（参考 index.html ）
      inject: true,
      chunks: ['b']
    }),
    new htmlWebpackPlugin({
      // 引入了两个打包后的文件 hello.js 和 c.js
      template: 'index.html',
      filename: 'c.html',
      title: 'js/hello.js', // 变相默认引入的 script 标签的直接内容（参考 index.html ）

      // inject 为 false ，表示打包之后，不引入 .js 的 script 标签（那么下面的 chunks 属性就没用了）
      inject: false,
      chunks: ['c']
    })
  ],

  // 自动监听更新 打包
  watch: true
}
