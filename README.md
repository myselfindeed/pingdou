# 拼豆图片转换工具

一个基于 React + TypeScript 的纯前端拼豆图纸生成工具。用户可以上传本地图片，选择裁剪比例，将图片转换为基于 MARD 221 色卡的拼豆图，并下载图纸与采购清单。

## 功能特性

- 本地单张图片上传，不上传服务器，不做数据库存储
- 支持原图比例、`4:3`、`3:4`、`16:9` 裁剪比例
- 根据图片比例自动生成默认图纸宽高，最多支持 `15,000` 个拼豆
- 使用 MARD 221 色卡约束最终输出颜色
- 颜色合并支持 `0`、`20`、`50`、`75`
- 颜色合并采用 LAB 色彩空间 + CIEDE2000 色差算法
- 支持编辑图纸宽高，宽高单位为拼豆数量
- 支持下载 SVG 图纸
- 支持下载 CSV 采购清单，包含色号、颜色 HEX、拼豆数量

## 技术栈

- React
- TypeScript
- Vite
- Vitest
- Testing Library
- ESLint

## 快速开始

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

启动后打开终端输出的地址，通常是：

```text
http://localhost:5173/
```

关停开发环境：

在运行 `npm run dev` 的终端中按：

```bash
Ctrl + C
```

## 常用命令

```bash
npm run dev        # 启动本地开发服务器
npm run build      # 类型检查并构建生产版本
npm run lint       # 运行 ESLint 代码检查
npm test           # 运行自动化测试
npm run test:watch # 以监听模式运行测试
```

## 项目结构

```text
src/
  components/
    EditorPanel.tsx      # 图纸设置、颜色合并、下载与采购清单面板
    PatternPreview.tsx   # 拼豆图预览
    UploadPanel.tsx      # 图片上传与裁剪比例选择
  lib/
    color.ts             # RGB/LAB/CIEDE2000、颜色匹配与统计
    conversion.ts        # 图片像素到拼豆网格的转换
    crop.ts              # 裁剪比例计算
    dimensions.ts        # 默认尺寸与尺寸校验
    export.ts            # SVG 图纸与 CSV 清单导出
    image.ts             # 本地图片加载与 canvas 采样
    mardPalette.ts       # MARD 221 静态色卡数据
  App.tsx                # 应用主流程
  main.tsx               # 应用入口
  styles.css             # 页面样式
```

## 颜色合并说明

颜色合并的目标是减少最终图纸使用的色种数量，同时保证所有输出颜色都来自 MARD 221 色卡。

当前实现流程：

1. 将图片像素 RGB 转换到 CIE LAB 色彩空间
2. 使用 CIEDE2000 计算视觉色差 ΔE
3. 使用颜色合并值 `0/20/50/75` 作为 ΔE 阈值
4. 在 MARD 221 色卡范围内收拢相近颜色
5. 生成拼豆网格与每个色号的用量统计

## 测试

项目包含核心算法和 UI 流程测试，覆盖：

- HEX 解析
- RGB 到 LAB 转换
- CIEDE2000 色差计算
- MARD 色卡约束与颜色合并
- 裁剪比例计算
- 默认图纸尺寸计算
- 尺寸合法性校验
- CSV 与 SVG 导出
- 上传、转换、编辑和下载 UI 流程

运行测试：

```bash
npm test
```

## 构建

生成生产版本：

```bash
npm run build
```

构建产物会输出到 `dist/` 目录。

## 当前不包含

- 账号注册/登录
- 图片上传服务器
- 数据库存储图片或图纸
- 保存图纸工作区
- 在线维护或编辑 MARD 色卡

## License

ISC
