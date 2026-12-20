# 非参 · 非参数统计复习站

面向 **王星《非参数统计（第二版）》第 1—8 章** 的静态复习网站。目标不是堆知识点，而是把“看到题干→判断方法→写出步骤”做成可反复练习的流程。

![站点预览](preview.jpg)

## 在线访问

部署后的 GitHub Pages 地址：

**https://yifeipei06.github.io/nonparam-review/**

## 打开方式

直接双击 `index.html` 即可使用；也可以在当前目录启动任意静态服务器：

```powershell
# 任选其一
python -m http.server 8080
# 然后打开 http://localhost:8080
```

站点已把 **KaTeX** 及其字体放在 `assets/vendor/katex/`，不依赖 CDN，断网也能渲染公式。

## 页面与功能

| 页面 | 作用 |
| --- | --- |
| 学习首页 `#/home` | 答题路径、章节地图、高频方法与精讲例题入口 |
| 方法图谱 `#/methods` | 25 个核心方法，按章节筛选 |
| 方法详情 `#/method/:id` | 固定五段模板：适用场景、原理、步骤、注意事项、例题 |
| 做题诊断 `#/diagnose` | 粘贴题干，按关键词与结构规则判定方法，输出匹配依据和答题骨架 |
| 例题精讲 `#/examples` | 14 道带完整解答的例题，可按 10 分/15 分题型筛选 |
| 自测刷题 `#/quiz` | 生成 2×10 + 4×15 的计算题卷（满分 100），附 2 道简答；交卷后逐题自评 |
| 简答背诵 `#/short` | 9 个概念类简答，支持展开/收起、随机抽题 |
| 站内搜索 `#/search?q=` | 搜索方法、例题、简答；标题匹配优先 |

其他细节：

- 方法页可点“标记已掌握”，进度写入浏览器 `localStorage`。
- 自测卷每题自评支持“满分 / 一半 / 0 分”，顶部实时显示总分。
- 例题里的 R 代码块支持一键复制。
- 手机端有抽屉式导航；打印自测卷时会隐藏导航与工具条。
- 所有数学公式在页面渲染时由 KaTeX 处理。

## 内容范围

- **25 个核心方法**：符号检验、Wilcoxon 符号秩、Cox-Stuart、游程、卡方拟合优度、K-S、顺序统计量/Walsh/Bootstrap 中位数置信区间、Brown-Mood、W-M-W、Mood、Moses、Kruskal-Wallis、Jonckheere-Terpstra、Friedman、Cochran Q、列联表独立性、齐性、Fisher 精确、Ridit、Spearman、Kendall、核密度、核回归。
- **14 道精讲例题**：习题 2.4（1）（2）、2.6、2.15、3.1、4.8，第六周置信区间作业（成绩与 nerve），以及 Fisher、Spearman、Brown-Mood、列联表、Kruskal-Wallis、Friedman 的教材型补例。
- **9 个简答**：参数 vs 非参数、秩、ARE、游程用途、核密度窗宽、Spearman/Pearson/Kendall、Kruskal-Wallis vs Friedman、独立性与齐性、Mood/Moses 是尺度检验。
- 第 1 章只放概念简答；第 2—8 章放方法与计算例题，不涉及第 9 章及以后内容。

## 来源说明

内容依据用户提供的王星《非参数统计（第二版）》PDF、课程课件、作业与习题图片整理。例题结果按图片中的 R 输出与教材型演算核对；补例标注为“教材型补例/微例”，用于演示书写流程，不冒充原书例题。

## 文件结构

```text
nonparam-review/
├─ index.html
├─ README.md
└─ assets/
   ├─ css/styles.css
   ├─ js/data.js       # 方法、例题、简答、诊断规则
   ├─ js/app.js        # 路由、渲染、搜索、自测与交互
   └─ vendor/katex/    # 本地 KaTeX 与字体
```

## 部署到 GitHub Pages

仓库包含 `.github/workflows/pages.yml`：推送到 `main` 分支后，GitHub Actions 会自动把站点部署到 Pages。

首次部署前，需要在仓库的 **Settings → Pages → Build and deployment** 中把 Source 设为 **GitHub Actions**。之后每次推送到 `main` 都会自动更新站点。

仓库：**https://github.com/yifeipei06/nonparam-review**

## 修改内容

- 新增/修改方法、例题、简答：编辑 `assets/js/data.js`。
- 修改样式：编辑 `assets/css/styles.css`。
- 修改路由、诊断打分、自测抽题：编辑 `assets/js/app.js`。
- 公式直接写在内容的 `\(...\)` 或 `$$...$$` 中，页面加载后统一渲染。
- R 代码放在 `<pre class="code-block"><code>...</code></pre>` 中；代码里的 `<` 要写成 `&lt;`，避免被浏览器当作 HTML 标签。

## 使用提醒

- “做题诊断”是**本地规则引擎**，不是大模型：它根据关键词、样本结构与检验目标给方法建议。遇到未覆盖的表述，请以方法图谱和例题为准。
- 诊断结果给的是“答题骨架”；具体数值题请到例题精讲看完整过程。
- 自测卷的 100 分只由 6 道计算题组成（2×10 + 4×15）；2 道简答用于背诵自查，不计入这 100 分。
- Bootstrap 例题的数值依赖随机种子；作业中应 `set.seed()` 并报告种子。
