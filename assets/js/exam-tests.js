/* 课堂测试整理：题目、答案与解析。按章节分组，答案默认折叠。 */

const TEST_BANK = [
  /* ---------------- 第 2 章 ---------------- */
  {
    id: 'runs-r6', ch: 2, topic: '游程数概率', type: 'fill', source: '课堂测试·游程',
    methodIds: ['runs'],
    question: String.raw`若 \(n=9,n_1=5,n_0=4\)，游程个数 \(R=6\) 的概率是多少？`,
    answer: String.raw`\(P(R=6)=36/126=2/7\approx0.286\)。`,
    explanation: String.raw`
      <p>总排列数：\(\binom95=126\)。\(R=6\) 时 1 与 0 各有 3 段（交替），可能 1 开头 0 结尾或相反。每种起点有 \(\binom{5-1}{3-1}\binom{4-1}{3-1}=6\cdot3=18\) 种，共 \(2\cdot18=36\) 种，所以概率 \(36/126=2/7\)。</p>
    `
  },
  {
    id: 'sign-vs-t', ch: 2, topic: '符号检验 vs t 检验', type: 'single', source: '课堂测试·符号检验',
    methodIds: ['sign'],
    question: String.raw`若符号检验的结论与 t 检验相反，最可能的原因是：`,
    options: ['符号检验的检验势更高', '符号检验更适用于大样本', 't 检验不要求正态分布', 't 检验对极端值更敏感'],
    answer: String.raw`D`,
    explanation: String.raw`t 检验用均值和平方，极端值会拉大均值和方差，导致结论异常；符号检验只看正负号，更稳健。`
  },
  {
    id: 'sign-one-sided-p', ch: 2, topic: '单侧 p 值误用', type: 'single', source: '课堂测试·符号检验',
    methodIds: ['sign'],
    question: String.raw`符号检验中，\(n'=12,S^+=2,S^-=10\)，已知单侧 \(P(K\le2)=0.0193\)。若误把单侧概率当最终 \(p\) 值，会怎样？`,
    options: ['高估了 p 值，正确双侧应为 0.9807', '高估了 p 值，正确双侧应为 0.0386', '低估了 p 值，正确双侧应为 0.0386', '低估了 p 值，正确双侧应为 0.9614'],
    answer: String.raw`C`,
    explanation: String.raw`双侧符号检验 \(p=2P(K\le\min(S^+,S^-))\)，应为 \(2\times0.0193=0.0386\)。直接用 0.0193 会低估 p 值，容易在 \(\alpha\) 介于 0.0193 与 0.0386 之间时错误拒绝。`
  },
  {
    id: 'sign-two-sided-p', ch: 2, topic: '双侧 p 值公式', type: 'single', source: '课堂测试·符号检验',
    methodIds: ['sign'],
    question: String.raw`符号检验中 \(P(K\le k)=0.010635\)，\(K=\min(S^+,S^-)\)。双侧 p 值应为：`,
    options: ['0.010635', String.raw`\(2\times0.010635\approx0.0213\)`, String.raw`\(0.010635^2\)`, String.raw`\(1-0.010635\)`],
    answer: String.raw`B`,
    explanation: String.raw`双侧检验把两侧尾部相加；对称分布下即单侧概率乘 2。`
  },
  {
    id: 'sign-t-outlier', ch: 2, topic: '异常值影响', type: 'single', source: '课堂测试·符号检验',
    methodIds: ['sign'],
    question: String.raw`某数据 t 检验不能拒绝（p≈0.89），符号检验拒绝（p≈0.02），数据有极端值且右偏。最可能原因是：`,
    options: ['极端值影响 t 检验，符号检验更稳健', '符号检验只适合小样本', '符号检验对均值更敏感', '符号检验计算错误，应以 t 检验为准'],
    answer: String.raw`A`,
    explanation: String.raw`t 检验依赖均值和方差，受极端值影响大；符号检验只利用中位数附近的正负信息，不要求正态，偏态数据下更稳健。`
  },
  {
    id: 'sign-splus-dist', ch: 2, topic: 'S+ 的分布', type: 'single', source: '课堂测试·符号检验',
    methodIds: ['sign'],
    question: String.raw`若 \(H_0:M_e=M_0\)，剔除 \(k\) 个等于 \(M_0\) 的观测后剩 \(n'\) 个。\(S^+\)（大于 \(M_0\) 的个数）服从：`,
    options: ['正态分布 N(0,1)', '卡方分布 χ²(n′−1)', '二项分布 B(n′,0.5)', 't 分布 t(n′−1)'],
    answer: String.raw`C`,
    explanation: String.raw`原假设下每个非零差值正负概率各 1/2，且独立，因此 \(S^+\sim B(n',0.5)\)。等于 \(M_0\) 的观测必须剔除。`
  },
  {
    id: 'sign-paired-h0', ch: 2, topic: '配对符号检验的原假设', type: 'single', source: '课堂测试·符号检验',
    methodIds: ['sign'],
    question: String.raw`符号检验用于配对样本比较，其零假设通常是：`,
    options: ['两总体均值相等', '两总体方差相等', '正负符号比例相等（P+=P−）', '两总体分布完全相同'],
    answer: String.raw`C`,
    explanation: String.raw`符号检验只关心差值正负，原假设是配对差值的中位数为 0，即正负号概率各 1/2；它不要求两总体分布完全相同。`
  },
  {
    id: 'sign-normal-correction', ch: 2, topic: '正态性修正项', type: 'single', source: '课堂测试·符号检验',
    methodIds: ['sign'],
    question: String.raw`符号检验正态近似中，若 \(S^+&lt;n'/2\)，修正项 \(C\) 的取值为：`,
    options: ['C=0', 'C=0.5', 'C=−0.5', 'C=1'],
    answer: String.raw`C`,
    explanation: String.raw`本课程约定：\(S^+>n'/2\) 时 \(C=+0.5\)，\(S^+&lt;n'/2\) 时 \(C=-0.5\)，\(S^+=n'/2\) 时 \(C=0\)。与“向均值收缩”的常见连续性校正方向不同，考试按课堂约定。`
  },
  {
    id: 'quantile-sminus', ch: 2, topic: '分位数检验的分布', type: 'single', source: '课堂测试·分位数',
    methodIds: ['sign'],
    question: String.raw`分位数检验中，\(H_0:M_{0.75}=40\)，检验统计量 \(S^-\)（小于 40 的个数）服从：`,
    options: ['B(n,0.5)', 'B(n,0.25)', 'B(n,0.75)', 'N(n/2,n/4)'],
    answer: String.raw`C`,
    explanation: String.raw`若总体 75% 分位数为 40，则小于 40 的概率约为 0.75，所以 \(S^-\sim B(n,0.75)\)。`
  },
  {
    id: 'wplus-values', ch: 2, topic: 'W+ 的取值', type: 'single', source: '课堂测试·Wilcoxon 符号秩',
    methodIds: ['wilcoxon-signed'],
    question: String.raw`当 n=3 时，W+ 的所有可能取值是：`,
    options: ['0,1,2,3', '0,1,2,3,4,5,6', '1,2,3,4,5,6', '1,2,3'],
    answer: String.raw`B`,
    explanation: String.raw`W+ 是正号对应秩之和。n=3 时秩为 1,2,3，任取若干秩相加，最小 0，最大 6。`
  },
  {
    id: 'wplus-prob', ch: 2, topic: 'W+ 的精确概率', type: 'single', source: '课堂测试·Wilcoxon 符号秩',
    methodIds: ['wilcoxon-signed'],
    question: String.raw`n=3 时，P(W+≤3) 的概率是：`,
    options: ['2/8', '3/8', '1/2', '5/8'],
    answer: String.raw`D`,
    explanation: String.raw`8 种正负号组合等可能。W+ 是正号秩之和，取值为 0、1、2、3 的组合共有 5 种（0；1；2；3 或 1+2），所以 5/8。`
  },
  {
    id: 'wplus-calc', ch: 2, topic: 'W+ 的计算', type: 'fill', source: '课堂测试·Wilcoxon 符号秩',
    methodIds: ['wilcoxon-signed'],
    question: String.raw`原始数据 \(4,6,9,15,31,33,36,65,77,88\)，检验 \(H_0:M\le16,H_1:M>16\)。求 W+。`,
    answer: String.raw`\(W^+=45\)。`,
    explanation: String.raw`
      <p>与 16 的差值：\(-12,-10,-7,-1,15,17,20,49,61,72\)。绝对值秩分别为 \(4,3,2,1,5,6,7,8,9,10\)。正号对应后 6 个，\(W^+=5+6+7+8+9+10=45\)。</p>
    `
  },
  {
    id: 'normal-gof-z', ch: 2, topic: '正态分布一致性检验', type: 'fill', source: '课堂测试·正态拟合',
    methodIds: ['chi-gof'],
    question: String.raw`由表 2.16 的 \(z_i=(b_i-\hat\mu)/S\) 推断，上组限为 30 时，标准正态值 \(Z_i\) 与累积概率 \(F_0(30)\) 各是多少？`,
    answer: String.raw`\(Z_i\approx-2.26\)，\(F_0(30)\approx0.0119\)。`,
    explanation: String.raw`
      <p>表中上组限 40、50 对应 \(z=-1.35,-0.44\)，相差 10 个单位、z 差 0.91，所以 \(S\approx10/0.91\approx11.0\)，\(\hat\mu\approx40+1.35\times11\approx54.8\)。于是</p>
      \[
      z_{30}=\frac{30-54.8}{11.0}\approx-2.26,\qquad F_0(30)=\Phi(-2.26)\approx0.0119.
      \]
    `
  },
  {
    id: 'pearson-chi-oe', ch: 2, topic: 'Pearson χ² 的符号', type: 'single', source: '课堂测试·拟合优度',
    methodIds: ['chi-gof'],
    question: String.raw`在拟合优度检验中，O_i 和 E_i 分别代表什么？`,
    options: ['O_i 是理论频数，E_i 是观测频数', 'O_i 是观测频数，E_i 是期望频数', 'O_i 是累计频数，E_i 是理论分布函数值', 'O_i 和 E_i 都是样本均值的估计'],
    answer: String.raw`B`,
    explanation: String.raw`O=Observed（观测频数），E=Expected（原假设下的期望频数）。`
  },
  {
    id: 'normal-scores', ch: 2, topic: '正态记分', type: 'single', source: '课堂测试·正态记分',
    methodIds: ['normal-scores'],
    question: String.raw`在正态记分检验中，为什么使用正态分布的分位点代替秩？`,
    options: ['正态分布分位点更容易计算', '秩本身不符合任何已知分布', '正态记分有更好的大样本性质，并将顺序数据转化为连续数据', '正态分布可以消除结'],
    answer: String.raw`C`,
    explanation: String.raw`正态记分把秩 \(R_i\) 换成 \(\Phi^{-1}(R_i/(n+1))\)，改善渐近效率，并把序数型数据转成连续得分。`
  },
  {
    id: 'ks-D', ch: 2, topic: 'K-S 统计量', type: 'single', source: '课堂测试·K-S',
    methodIds: ['ks-one'],
    question: String.raw`Kolmogorov-Smirnov 检验中 \(D_n=\max|F_n(x)-F_0(x)|\) 的理解，正确的是：`,
    options: ['经验分布与理论分布之间的最大垂直偏差', '所有点上差值的平均值', 'D_n 越小越应拒绝原假设', 'D_n 只适用于正态分布'],
    answer: String.raw`A`,
    explanation: String.raw`\(D_n\) 是两条分布函数曲线的最大垂直距离。它越大越不支持原假设，可用于任意连续分布。`
  },
  {
    id: 'shortest-ci', ch: 2, topic: '最短置信区间', type: 'single', source: '课堂测试·顺序统计量',
    methodIds: ['ci-order'],
    question: String.raw`16 名学生成绩，为什么 \([X_{(5)},X_{(13)}]=(65,82)\) 被认为是“长度最短的高置信度区间”？`,
    options: ['它包含样本中位数的实际观测值', '在所有置信度 ≥95% 的 24 个候选区间中它最窄', '它是唯一关于样本中心对称的区间', '它左右端点概率之和最大'],
    answer: String.raw`B`,
    explanation: String.raw`教材采用“两步搜索”：先保留所有覆盖概率 ≥1−α 的候选，再从候选中挑长度最短的。`
  },
  {
    id: 'pbinom-loop', ch: 2, topic: '二项搜索代码', type: 'fill', source: '课堂测试·顺序统计量',
    methodIds: ['ci-order'],
    question: String.raw`R 中顺序统计量置信区间的循环，条件 ` + '`if (conf &lt; 1-alpha)`' + String.raw` 的作用是什么？`,
    answer: String.raw`从两端向中间搜索；当覆盖率首次低于 1−α 时跳出循环，并把前一个 k 记为 K1。`,
    explanation: String.raw`代码在寻找恰好满足覆盖率 ≥95% 的边界下标；跳出时要做 k−1，否则会把不合格的 k 当成 K1。`
  },
  {
    id: 'walsh-pairs', ch: 2, topic: 'Walsh 平均', type: 'single', source: '课堂测试·顺序统计量',
    methodIds: ['ci-walsh'],
    question: String.raw`在对称分布中使用 Walsh 平均法估计中位数置信区间时，为什么要计算所有成对数据的平均值？`,
    options: ['必须包含最小值和最大值', '为了在所有满足置信水平 ≥1−α 的候选中找到长度最短的最优区间', '因为每个区间概率都等于 1−α', '为了确保区间对称'],
    answer: String.raw`B`,
    explanation: String.raw`Walsh 平均把样本扩大为 \(n(n+1)/2\) 个成对平均，再按二项搜索取区间；穷举候选的目的是找出满足置信要求且最短的区间。`
  },

  /* ---------------- 第 3 章 ---------------- */
  {
    id: 'bm-table', ch: 3, topic: 'Brown-Mood 列联表', type: 'fill', source: '课堂测试·Brown-Mood',
    methodIds: ['brown-mood'],
    question: String.raw`X：10,8,12,16,5,9,7,11,6；Y：12,15,20,18,13,14,9,16。求混合中位数、A、B、C、D。`,
    answer: String.raw`中位数 12；A=1，B=6；C=7，D=1（课堂系统对结的容错：C=6 或 7，D=1 或 2）。`,
    explanation: String.raw`
      <p>合并排序：\(5,6,7,8,9,9,10,11,12,12,13,14,15,16,16,18,20\)，第 9 个为 12。</p>
      <p>大于 12：X 只有 16，故 A=1；Y 有 15,20,18,13,14,16，故 B=6。若严格按“小于 12 且剔除两个等于 12 的观测”，X 有 7 个、Y 有 1 个，即 C=7,D=1。系统也接受 C=6,D=2，是结的处理口径不同；答题时注明是否剔除等于中位数的观测。</p>
    `
  },
  {
    id: 'wmw-wba', ch: 3, topic: 'W-M-W 秩和', type: 'fill', source: '课堂测试·W-M-W',
    methodIds: ['wmw'],
    question: String.raw`A 组 10,8,12,16,5,9,7,11,6；B 组 12,15,20,18,13,14,9,16。求 W_BA（按课件下标约定）。`,
    answer: String.raw`W_BA=9.5。`,
    explanation: String.raw`
      <p>混合编秩后 A 组秩和 \(W_A=54.5\)。减去 A 组自身秩和基数 \(\frac{9\cdot10}{2}=45\)，得 \(W=9.5\)。另一组 \(W_B=98.5\)，对应 \(W=62.5\)。下标写法各教材不同，关键是先写清“哪一组的秩和”。</p>
    `
  },
  {
    id: 'jt-w', ch: 3, topic: 'J-T 两两计数', type: 'fill', source: '课堂测试·J-T',
    methodIds: ['jt'],
    question: String.raw`三种减肥方式，第一种 3.7,3.8,3.0,3.9,2.7；第二种 7.3,5.2,5.3,5.7,6.5；第三种 9.0,6.9,7.1,8.7。求 W12、W13、W23。`,
    answer: String.raw`W12=25，W13=20，W23=18。`,
    explanation: String.raw`每组 5 个，两两共 25 对。J-T 的 W_ij 统计“第 i 组小于第 j 组”的对数（有结计 1/2）。三种方式整体递增，所以前两组几乎全小于后两组；按题中数据逐对计数得 25、20、18。`
  },

  /* ---------------- 第 4 章 ---------------- */
  {
    id: 'design-lamp', ch: 4, topic: '试验设计类型', type: 'single', source: '课堂测试·试验设计',
    methodIds: ['kw'],
    question: String.raw`三种灯泡各随机抽取不等数量做寿命测试，比较寿命是否相同。属于哪种设计？`,
    options: ['完全随机设计', '完全随机区组设计', '均衡不完全区组设计'],
    answer: String.raw`A`,
    explanation: String.raw`观测按处理组独立抽取，没有按区组配对/配伍，也没有每个区组内接受全部处理的限制，属于完全随机设计，可用 Kruskal-Wallis。`
  },
  {
    id: 'design-salesman', ch: 4, topic: '区组设计辨析（存疑）', type: 'single', source: '课堂测试·试验设计',
    methodIds: ['cochran', 'friedman'],
    question: String.raw`三位推销员向同一批12位客户推销，每位客户都记录三人的满意/不满意。该设计类型是？`,
    options: ['完全随机设计', '完全随机区组设计', '不完全区组设计', '确保每个处理在每个区组出现多次'],
    answer: String.raw`系统标 C；按表结构应更接近 B。`,
    explanation: String.raw`表中每个客户（区组）都有甲、乙、丙三人的 0/1 结果，符合“每个区组接受全部处理”的完全随机区组。在线测试标 C（不完全区组）与表结构冲突。考试建议先说明“按表是完整区组、Cochran 适用”，并向老师确认口径。`
  },
  {
    id: 'anova-assumptions', ch: 4, topic: '方差分析基本假定', type: 'single', source: '课堂测试·方差分析',
    methodIds: ['kw'],
    question: String.raw`进行多总体位置参数推断时，以下哪一项不是方差分析的基本假定？`,
    options: ['各总体服从正态分布', '各总体方差相同', '观测值相互独立', '各组样本容量必须相等'],
    answer: String.raw`D`,
    explanation: String.raw`方差分析的三个基本假定是正态性、方差齐性、独立性；不要求各组样本量相等（但不等时计算/检验要相应处理）。`
  },
  {
    id: 'friedman-ranks', ch: 4, topic: 'Friedman 编秩', type: 'single', source: '课堂测试·Friedman',
    methodIds: ['friedman'],
    question: String.raw`关于 Friedman 秩方差分析中“秩”的计算与性质，正确的是：`,
    options: ['需要在所有 b×k 个观测中统一排序，得到全局秩', '需在每个区组内对 k 个观测进行排序得到秩，不同区组间的秩不可直接比较', '只需先减区组均值再排序', '不同区组中的秩可以直接相加来比较区组差异'],
    answer: String.raw`B`,
    explanation: String.raw`Friedman 的核心是区组内编秩：每个区组单独把 k 个处理排成 1 到 k，再把同一处理的秩跨区组相加。`
  },
  {
    id: 'friedman-ties', ch: 4, topic: 'Friedman 结修正', type: 'single', source: '课堂测试·Friedman',
    methodIds: ['friedman'],
    question: String.raw`Friedman 数据中存在结时，应如何修正检验统计量 Q？`,
    options: ['忽略结，直接用原公式', '用 Q_c=Q/(1−C)，其中 C 为结频数算出的修正系数', '删除含结的数据重新检验', '改用 Kruskal-Wallis 检验'],
    answer: String.raw`B`,
    explanation: String.raw`存在结时用 \(Q_c=Q/(1-C)\)，\(C\) 由各区组内结的 \(\sum(t^3-t)\) 计算；结会降低秩的方差，需要修正。`
  },
  {
    id: 'aligned-rank', ch: 4, topic: 'Hodges-Lehmann 调整秩和', type: 'single', source: '课堂测试·调整秩和',
    methodIds: ['friedman'],
    question: String.raw`Hodges-Lehmann 调整秩和检验与 Friedman 检验在处理区组效应上的主要区别是：`,
    options: ['HL 在每个区组内独立编秩，Friedman 把所有数据混合编秩', 'HL 先减去区组位置估计（均值/中位数）得到调整观测，再混合编秩；Friedman 在每个区组内独立编秩', 'HL 只用于二分类数据', '两者完全相同'],
    answer: String.raw`B`,
    explanation: String.raw`调整秩和检验先扣除区组效应（每个观测减去所在区组的均值/中位数），再对调整后的数据混合编秩、做秩检验；Friedman 是区组内直接编秩。`
  },
  {
    id: 'cochran-use', ch: 4, topic: 'Cochran 检验适用', type: 'single', source: '课堂测试·Cochran',
    methodIds: ['cochran'],
    question: String.raw`Cochran 检验主要适用于哪种数据和设计？`,
    options: ['完全随机设计中的连续变量，比较多个独立均值', '完全随机区组设计中，观测值为二元数据（0/1、成功/失败）', '均衡不完全区组设计，且数据有大量结', '两个独立样本的连续变量'],
    answer: String.raw`B`,
    explanation: String.raw`Cochran Q 是 Friedman 在二分类响应上的对应方法：随机区组 + 0/1 数据，比较多个处理的成功率。`
  },
  {
    id: 'kw-vs-others', ch: 4, topic: '多组方法选择', type: 'single', source: '课堂测试·多组方法',
    methodIds: ['kw', 'friedman', 'jt'],
    question: String.raw`完全随机设计的多组位置推断，若方差分析基本假定不满足且备择假设为无序，应优先选择：`,
    options: ['Friedman 秩方差分析', 'Kruskal-Wallis 检验', 'Jonckheere-Terpstra 检验', 'Durbin 不完全区组分析'],
    answer: String.raw`B`,
    explanation: String.raw`Kruskal-Wallis 用于 k 组独立样本、无序备择；Friedman 用于随机区组；J-T 用于有序备择；Durbin 用于不完全区组。`
  },
  {
    id: 'dunn-posthoc', ch: 4, topic: 'Dunn 两两比较', type: 'single', source: '课堂测试·多重比较',
    methodIds: ['multiple-comparison'],
    question: String.raw`Kruskal-Wallis 后的两两比较，采用 Dunn 方法时，下列哪项正确？`,
    options: ['仍用原显著性水平 α', '用 Bonferroni 校正为 α/k', '校正后的显著性水平为 α*=α/[k(k−1)]，|Z|≥z_{1−α*} 时拒绝', '无需调整，直接用 z_{0.975}'],
    answer: String.raw`C`,
    explanation: String.raw`两两比较要控制整体第一类错误；本课程采用 \(\alpha^*=\alpha/[k(k-1)]\)，用 \(z_{1-\alpha^*}\) 作为临界值。`
  },
  {
    id: 'hw-alpha', ch: 4, topic: 'H-W 临界值', type: 'fill', source: '课堂测试·多重比较',
    methodIds: ['multiple-comparison'],
    question: String.raw`Hollander-Wolfe 两处理间比较，\(k=5,\alpha=0.05\)。求 \(\alpha^*\) 和正态临界值。`,
    answer: String.raw`α*=0.0025；z≈2.81。`,
    explanation: String.raw`H-W 中 \(\alpha^*=\alpha/[k(k-1)]=0.05/20=0.0025\)，若用 \(z_{1-\alpha^*}\)，查表约 2.81。`
  },

  /* ---------------- 第 5 章 ---------------- */
  {
    id: 'independence-h0', ch: 5, topic: '独立性检验的 H0', type: 'single', source: '课堂测试·列联表',
    methodIds: ['contingency'],
    question: String.raw`卡方独立性检验中，零假设通常表述为：`,
    options: ['行变量和列变量的联合概率等于边缘概率之积', '行变量和列变量之间存在强相关性', '分类变量比例在不同组间不一致', '观察频数与期望频数差异显著'],
    answer: String.raw`A`,
    explanation: String.raw`独立性即 \(P(A\cap B)=P(A)P(B)\)；等价地，每个格子的期望频数等于行合计×列合计/总数。`
  },
  {
    id: 'kappa-vs-mcnemar', ch: 5, topic: 'Kappa vs McNemar', type: 'single', source: '课堂测试·分类数据',
    methodIds: ['kappa', 'mcnemar'],
    question: String.raw`Kappa 统计量与 McNemar 检验的主要区别是：`,
    options: ['Kappa 用于比较两个相关样本的比例差异，McNemar 评估一致性', 'Kappa 利用整张列联表评价一致性，McNemar 仅基于不一致数据判断是否有显著变化', 'Kappa 通过卡方计算 p 值', 'Kappa 用于独立样本，McNemar 用于连续变量'],
    answer: String.raw`B`,
    explanation: String.raw`Kappa 评价“一致程度”，用全部格子；McNemar 是配对卡方，只看 \(b,c\) 两个不一致格，检验边际比例是否相同。`
  },
  {
    id: 'fisher-range-2-5', ch: 5, topic: 'Fisher 表的取值范围', type: 'single', source: '课堂测试·Fisher',
    methodIds: ['fisher'],
    question: String.raw`2×2 表行合计为 5,3，列合计为 5,3，n11 的可能取值范围是：`,
    options: ['0 到 3', '2 到 5', '3 到 8', '1 到 4'],
    answer: String.raw`B`,
    explanation: String.raw`固定边缘后，\(n_{11}\) 的下界为 \(\max(0,5+5-8)=2\)，上界为 \(\min(5,5)=5\)。`
  },
  {
    id: 'chi-large', ch: 5, topic: 'χ² 统计量含义', type: 'single', source: '课堂测试·列联表',
    methodIds: ['contingency'],
    question: String.raw`卡方统计量 \(\chi^2=\sum (n_{ij}-m_{ij})^2/m_{ij}\) 较大时，意味着：`,
    options: ['样本量过小', '分类变量完全独立', '期望频数计算错误', '观测频数与期望频数差异较大，倾向于拒绝原假设'],
    answer: String.raw`D`,
    explanation: String.raw`卡方统计量度量观测与独立假设下期望频数的偏离；越大，越不支持独立性。`
  },
  {
    id: 'expected-count', ch: 5, topic: '期望频数公式', type: 'single', source: '课堂测试·列联表',
    methodIds: ['contingency'],
    question: String.raw`血型与肝病列联表中 \(m_{11}\approx89.3\) 是如何得到的？哪个式子正确？`,
    options: [String.raw`\(m_{11}=\frac{98+38+289}{3}\)`, String.raw`\(m_{11}=\frac{196\times425}{933}\)`, String.raw`\(m_{11}=\frac{196+425}{2}\)`, String.raw`\(m_{11}=\frac{98\times289}{425}\)`],
    answer: String.raw`B`,
    explanation: String.raw`期望频数 \(E_{ij}=R_iC_j/n\)：第一行合计 196，第一列合计 425，总样本 933，所以 \(196\times425/933\approx89.3\)。`
  },
  {
    id: 'homogeneity-independence', ch: 5, topic: '齐性 vs 独立性', type: 'single', source: '课堂测试·分类数据',
    methodIds: ['homogeneity', 'contingency'],
    question: String.raw`齐性检验（Homogeneity Test）与独立性检验在方法上的关系是：`,
    options: ['检验方法相同，但原假设的解释角度不同', '齐性检验不需要计算期望频数', '独立性检验适用于配对数据，齐性检验适用于独立样本', '齐性检验使用 t 统计量，独立性使用卡方'],
    answer: String.raw`A`,
    explanation: String.raw`两者都用 \(E_{ij}=R_iC_j/n\) 和同一个卡方统计量、自由度；区别在抽样设计：独立性是一个总体中两个变量，齐性是多个总体比较同一分类变量的分布。`
  },
  {
    id: 'fisher-range-0-10', ch: 5, topic: 'Fisher 表的取值范围', type: 'fill', source: '课堂测试·Fisher',
    methodIds: ['fisher'],
    question: String.raw`药物 A 行合计 10，药物 B 行合计 30，有效列合计 15，无效列合计 25。n11 的所有可能取值是？`,
    answer: String.raw`0 到 10。`,
    explanation: String.raw`固定边缘时，\(n_{11}\) 的下界 \(\max(0,10+15-40)=0\)，上界 \(\min(10,15)=10\)，所以可取 0,1,...,10。`
  },

  /* ---------------- 第 6 章 ---------------- */
  {
    id: 'spearman-pearson', ch: 6, topic: 'Spearman 与 Pearson', type: 'judge', source: '课堂测试·秩相关',
    methodIds: ['spearman'],
    question: String.raw`Spearman 秩相关模仿了 Pearson 相关的思想。这个说法：`,
    options: ['A. 正确', 'B. 错误'],
    answer: String.raw`A`,
    explanation: String.raw`Spearman 是对两个变量的秩计算 Pearson 相关，所以它确实是“先转秩，再套 Pearson 思想”。`
  },
  {
    id: 'kappa-cells', ch: 6, topic: 'Kappa 完全一致', type: 'fill', source: '课堂测试·Kappa',
    methodIds: ['kappa'],
    question: String.raw`甲、乙两名医生对 64 例患者诊断的 2×2 表中，若诊断结果完全一致，b、c 两格应各为多少？`,
    answer: String.raw`b=0，c=0。`,
    explanation: String.raw`完全一致意味着所有对象都落在对角线的 a、d 两格；不一致格 b、c 必须为 0。`
  },
  {
    id: 'pearson-applicability', ch: 6, topic: 'Pearson 适用条件', type: 'single', source: '课堂测试·秩相关',
    methodIds: ['spearman'],
    question: String.raw`关于 Pearson 相关系数的适用条件，哪项正确？`,
    options: ['适用于任何类型数据，包括分类和有序变量', '要求两个变量来自正态总体，并且是连续变量', '存在异常值时仍能稳健反映相关性', '样本量小于 30 时比 Spearman 更可靠'],
    answer: String.raw`B`,
    explanation: String.raw`Pearson 要求连续、近似正态，对异常值敏感；不适用于无序分类或有明显异常值的数据。`
  },
  {
    id: 'kendall-concordant', ch: 6, topic: 'Kendall 一致对', type: 'single', source: '课堂测试·Kendall τ',
    methodIds: ['kendall'],
    question: "Kendall τ 中“协同（concordant）”指的是什么情况？",
    options: ['当 (x_j−x_i)(y_j−y_i)>0 时，称两对被协同', '当 x_i=y_i 且 x_j=y_j 时', '当两个变量的秩和相等时', '当 (x_j−x_i)(y_j−y_i)<0 时'],
    answer: String.raw`A`,
    explanation: String.raw`同向变化为一致对：\(x\) 增大 \(y\) 也增大（或都减小），乘积为正。反向变化为不一致对。`
  },
  {
    id: 'kendall-nc-nd', ch: 6, topic: 'Kendall 计数', type: 'fill', source: '课堂测试·Kendall τ',
    methodIds: ['kendall'],
    question: String.raw`5 名同学体重 x：75,95,85,70,76；肺活量 y：2.62,2.91,2.94,2.11,2.17。求同向对数 Nc 和反向对数 Nd。`,
    answer: String.raw`Nc=8，Nd=2。`,
    explanation: String.raw`共 \(\binom52=10\) 对。逐对比较 \((x_j-x_i)(y_j-y_i)\) 符号；同向 8 对、反向 2 对（按题目给定数据及排序方向计数）。`
  },
  {
    id: 'ols-min', ch: 6, topic: 'OLS 目标', type: 'single', source: '课堂测试·中位数回归',
    methodIds: ['median-reg'],
    question: String.raw`在普通最小二乘法（OLS）中，目标是：`,
    options: ['残差绝对值之和最小', '残差平方和最小', '预测值与实际值之间最大偏差最小', '自变量与因变量的中位数之差最小'],
    answer: String.raw`B`,
    explanation: String.raw`OLS 最小化 \(\sum(Y_i-\hat Y_i)^2\)，估计条件均值；中位数回归最小化绝对残差和。`
  },
  {
    id: 'theil-median', ch: 6, topic: 'Theil 方法', type: 'single', source: '课堂测试·中位数回归',
    methodIds: ['median-reg'],
    question: String.raw`Theil 方法估计回归系数时，主要依赖什么统计量？`,
    options: ['每对观测值之间斜率的中位数', '残差平方和的最小值', 'X 和 Y 的均值之比', 'X 与 Y 的 Pearson 相关系数'],
    answer: String.raw`A`,
    explanation: String.raw`Theil 斜率是全部两点斜率 \((y_j-y_i)/(x_j-x_i)\) 的中位数；比 OLS 更稳健。`
  },
  {
    id: 'ols-vs-median', ch: 6, topic: 'OLS 与中位数回归', type: 'single', source: '课堂测试·中位数回归',
    methodIds: ['median-reg'],
    question: String.raw`关于 OLS 与中位数回归在信息描述上的区别，哪项正确？`,
    options: ['OLS 描述条件中位数，中位数回归描述条件均值', '两者都只能描述条件均值', 'OLS 描述条件均值，中位数回归描述条件中位数，更适合偏态分布', '中位数回归可以完整刻画 Y 的整个条件分布'],
    answer: String.raw`C`,
    explanation: String.raw`OLS 关注条件均值；中位数回归关注条件中位数，对偏态/异常值更稳健。完整条件分布要靠分位数回归的多个 τ。`
  },
  {
    id: 'bm-slope', ch: 6, topic: 'Brown-Mood 斜率', type: 'single', source: '课堂测试·中位数回归',
    methodIds: ['median-reg'],
    question: String.raw`Brown-Mood 方法估计回归斜率的基本思路是：`,
    options: ['最小化所有点到直线的距离和', '用 X 和 Y 的样本协方差除以 X 方差', '按 X 的中位数分为两组，用两组 Y 中位数之差除以 X 中位数之差', '取所有两点斜率的中位数'],
    answer: String.raw`C`,
    explanation: String.raw`Brown-Mood 用 X 的中位数把样本分成低、高两组，比较两组 Y 的中位数差异，除以两组 X 中位数差异。`
  },
  {
    id: 'bm-intercept', ch: 6, topic: 'Brown-Mood 回归判断', type: 'single', source: '课堂测试·中位数回归',
    methodIds: ['median-reg'],
    question: String.raw`Brown-Mood 回归中，若回归直线正确，数据点应呈现什么特征？`,
    options: ['所有点都落在直线上', '点在直线两侧较均匀分布，且左右两侧的数据分布较平衡', '点集中在 X 中位数附近形成旋状', '左侧点一定多于右侧点'],
    answer: String.raw`B`,
    explanation: String.raw`回归线正确时，残差应大致对称分布；左右两半都有足够数据，且上下分布较均衡，不能只靠一侧拟合。`
  },
  {
    id: 'theil-test', ch: 6, topic: 'Theil 斜率检验', type: 'single', source: '课堂测试·中位数回归',
    methodIds: ['median-reg'],
    question: String.raw`Theil 检验如何利用 Kendall τ 做斜率检验？`,
    options: ['直接比较不同样本的斜率估计', '计算 X_i 与残差 Y_i−β0X_i 之间的 Kendall τ，若相关显著则拒绝斜率等于 β0', '检验残差的秩是否服从正态', '比较残差平方和与 F 分布'],
    answer: String.raw`B`,
    explanation: String.raw`若 \(H_0:\beta_1=\beta_0\) 成立，\(Y_i-\beta_0X_i\) 应与 \(X_i\) 无单调相关。因此用 Kendall τ 检验二者相关性；显著则拒绝。`
  },
  {
    id: 'quantile-q', ch: 6, topic: '分位数回归的 q', type: 'single', source: '课堂测试·分位数回归',
    methodIds: ['quantile-reg'],
    question: String.raw`分位数回归图中，回归线位于数据点上方、关注条件分布上尾，对应的 q 最可能是：`,
    options: ['0.1', '0.9'],
    answer: String.raw`B`,
    explanation: String.raw`q 越大越关注条件分布的上尾，拟合线越靠上；q=0.1 关注下尾。`
  },
  {
    id: 'quantile-loss', ch: 6, topic: '分位数回归损失', type: 'single', source: '课堂测试·分位数回归',
    methodIds: ['quantile-reg'],
    question: String.raw`分位数回归与 OLS 在损失函数上的主要区别是：`,
    options: ['都使用平方损失', '分位数回归最小化非对称绝对残差之和，OLS 最小化残差平方和', '分位数回归使用绝对值，OLS 使用指数损失', '分位数回归最小化对数损失'],
    answer: String.raw`B`,
    explanation: String.raw`分位数回归用 \(\rho_\tau(u)=u(\tau-I(u&lt;0))\) 的加权绝对损失，对不同方向的残差赋不同权重；OLS 用平方损失。`
  },
  {
    id: 'quantile-weights', ch: 6, topic: 'q 的作用', type: 'single', source: '课堂测试·分位数回归',
    methodIds: ['quantile-reg'],
    question: String.raw`分位数回归中，不同分位数 q 对拟合的影响是：`,
    options: ['q 会赋予拟合线上/下数据点不同权重，从而产生不同条件分位数拟合函数', '所有 q 都生成同一条直线', 'q 只影响截距不影响斜率', 'q 越大残差平方和越小'],
    answer: String.raw`A`,
    explanation: String.raw`q 决定上尾/下尾的权重：q 大时更重视上尾、拟合线更高；q 小时更重视下尾。`
  },
  {
    id: 'engel', ch: 6, topic: '恩格尔曲线', type: 'single', source: '课堂测试·分位数回归',
    methodIds: ['quantile-reg'],
    question: String.raw`恩格尔定律说明，随着家庭收入增加，食品支出占总消费的比例通常：`,
    options: ['上升', '不变', '下降', '先升后降'],
    answer: String.raw`C`,
    explanation: String.raw`恩格尔系数：收入越低，食品支出占比越高；收入增加，该比例下降。`
  }
];

const TEST_CHAPTERS = [2, 3, 4, 5, 6];

/* 简答/选择题里的“方法怎么选”速查 */
const SELECTION_GUIDE = [
  {
    title: '2×2 列联表',
    body: '独立两样本 → 卡方独立性/齐性；期望频数 &lt;5 → Fisher。配对二分类 → McNemar。两名评审者一致性 → Kappa。等级资料 → Ridit。'
  },
  {
    title: '两组连续/有序数据',
    body: '配对 → 符号检验（只看正负）或 Wilcoxon 符号秩（看大小、要求对称）。独立 → Brown-Mood（中位数）或 W-M-W（整体位置平移）。'
  },
  {
    title: '三组及以上',
    body: '独立、无序 → Kruskal-Wallis；独立、有自然顺序 → Jonckheere-Terpstra；随机区组 → Friedman；随机区组 + 0/1 → Cochran；KW 拒绝后 → Dunn/H-W 两两比较。'
  },
  {
    title: '相关与一致性',
    body: '两个变量单调相关 → Spearman；两个变量/两位评委 → Kendall τ；多位评委对多个对象 → Kendall W；两名评委分类一致 → Kappa。'
  },
  {
    title: '回归',
    body: 'OLS 描述条件均值；中位数回归最小化绝对残差；Theil 用两点斜率中位数；Brown-Mood 用 X 中位数分组；分位数回归描述条件分位数（数值不考）。'
  }
];

const EXAM_EXCLUDED = [
  { title: '线性分位数回归的具体数值计算', reason: '计算量大，老师明确不考；只记损失函数、q 的含义与优缺点。', methodId: 'quantile-reg' },
  { title: 'Bootstrap 的具体数值区间', reason: '有放回随机重抽，每个人抽到的样本不同；只记“有放回、重复 B 次、估标准误”的思想。', methodId: 'ci-bootstrap' },
  { title: 'Moses 检验的随机分组计算', reason: '需随机把每组拆成子组，结果依赖随机分组；只记“对异常值稳健的尺度检验”。', methodId: 'moses' }
];
