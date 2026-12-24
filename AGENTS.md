# FunnyTool 工作区约定

这里存放独立的小工具、设计方案和建模项目。以下规则适用于整个工作区。

- 每个新工具或独立设计都先在 FunnyTool 根目录下新建一个专属文件夹，再开始工作。项目名、工具名、文件夹名和文件名一律使用英文。项目目录用小写英文和连字符，如 image-resizer，展示名用 Image Resizer。保留现有根目录 FunnyTool。
- 修改已有工具时，先查找并复用它的文件夹。遇到同名但用途不同的项目，另取清晰的名称，避免覆盖。
- 代码、设计稿、模型、素材、依赖配置、测试和导出文件都放进所属项目的文件夹。根目录只放项目文件夹和工作区级的说明、规则或配置。
- 小项目可以直接在专属文件夹里放文件。文件多了再按需创建 src、assets、docs、exports 等子目录。

## Little Joy Toolbox

- 公开仓库为 AndrewWant-learn/little-joy-toolbox。推送到 main 会自动部署 GitHub Pages。不得提交隐私信息或凭据。需要在线打开的网页工具把公开资源放在各自的 public/ 下，entry 使用 public/index.html。

- little-joy-toolbox 是统一入口。界面、工具列表及使用说明默认用英文。不要把工具源码放入入口目录。
- 新项目必须按根目录 README.md 的格式创建 tool.json 和 README.md，记录用途、依赖、操作步骤、示例及版本变更。没有入口或下载地址时省略对应字段。
- 每个工具独立管理版本。发布时同步更新版本号、变更记录和对应下载链接，使用 <tool-id>-v<version> 标签。优先使用 GitHub Releases。
- 每次新增、删除或修改项目后运行 node little-joy-toolbox/build.mjs 和 node little-joy-toolbox/build.mjs --check，将生成的 index.html 一起纳入版本管理。修改工具箱界面请编辑 template.html。
