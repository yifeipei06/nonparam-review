/* 非参数统计复习站 · 内容数据
   范围：王星《非参数统计（第二版）》第 1—8 章
   公式使用 KaTeX 语法，由 app.js 统一渲染。
*/

const CHAPTERS = [
  { no: 1, name: '非参数统计导论', short: '导论', desc: '参数与非参数、秩、相对效率', count: 0 },
  { no: 2, name: '单样本推断', short: '单样本', desc: '符号、游程、拟合优度与中位数置信区间', count: 9 },
  { no: 3, name: '两独立样本', short: '两样本', desc: '中位数、位置与尺度检验', count: 4 },
  { no: 4, name: '多组数据位置推断', short: '多组', desc: '独立、有序与区组设计', count: 4 },
  { no: 5, name: '分类数据', short: '分类', desc: '列联表、精确检验与等级资料', count: 4 },
  { no: 6, name: '秩相关分析', short: '相关', desc: 'Spearman 与 Kendall', count: 2 },
  { no: 7, name: '非参数密度估计', short: '密度', desc: '直方图与核密度', count: 1 },
  { no: 8, name: '一元非参数回归', short: '回归', desc: '核回归与局部多项式', count: 1 }
];

const METHODS = [
  {
    id: 'sign',
    no: 1,
    chapter: 2,
    title: '符号检验',
    subtitle: 'Sign Test',
    tags: ['单样本', '配对样本', '中位数'],
    keywords: ['符号检验', '正负号', '配对差值', '中位数', '二项分布'],
    scene: String.raw`
      <p>题干出现“<strong>单样本检验中位数</strong>”“<strong>配对数据</strong>”“<strong>只关心差值正负</strong>”“<strong>分布不必对称</strong>”等信号时，优先考虑符号检验。</p>
      <ul>
        <li>单样本：检验总体中位数是否等于给定值 \(M_0\)。</li>
        <li>配对样本：检验两次测量的差值中位数是否为 0。</li>
        <li>数据只有大小顺序、无法可靠度量差值幅度，或存在明显偏态、异常值时，符号检验尤其稳健。</li>
      </ul>
    `,
    principle: String.raw`
      <p>令 \(S_+\) 为大于 \(M_0\) 的样本数，\(S_-\) 为小于 \(M_0\) 的样本数，差值为 0 的观测剔除。若原假设成立，每个非零差值取正号或负号的概率均为 \(1/2\)，因此</p>
      $$S_+ \sim \operatorname{Bin}(n,\tfrac12),$$
      <p>其中 \(n\) 是剔除零差值后的有效样本量。正负号数量严重失衡，就构成对原假设的反证。符号检验不要求总体对称，也不使用差值大小。</p>
    `,
    steps: String.raw`
      <ol>
        <li><strong>建立假设。</strong>双侧：\(H_0:M=M_0\leftrightarrow H_1:M\ne M_0\)；单侧按题意设定方向。</li>
        <li><strong>计算差值并剔除零。</strong>\(D_i=X_i-M_0\)（配对数据为 \(D_i=X_i-Y_i\)），删除 \(D_i=0\)，记有效样本量为 \(n\)。</li>
        <li><strong>数符号。</strong>统计 \(S_+\)、\(S_-\)，令 \(S=\min(S_+,S_-)\)。</li>
        <li><strong>精确检验。</strong>小样本查符号检验表；也可算双侧
        \[
        p=2\sum_{i=0}^{S}\binom{n}{i}\left(\frac12\right)^n.
        \]</li>
        <li><strong>大样本正态近似。</strong>常用
        \[
        Z=\frac{S_+-n/2}{\sqrt n/2}
        \]
        或等价地以 \(S\) 计算。本课程的正态性修正约定：\(S^+>n'/2\) 时 \(C=+0.5\)，\(S^+&lt;n'/2\) 时 \(C=-0.5\)，\(S^+=n'/2\) 时 \(C=0\)，即
        \[
        Z=\frac{S^+-n'/2+C}{\sqrt{n'}/2}.
        \]
        </li>
        <li><strong>判断。</strong>\(p\le\alpha\)，或统计量落入拒绝域，则拒绝 \(H_0\)。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li><strong>零差值必须剔除</strong>，否则 \(n\) 被高估，检验会偏保守或偏激进。</li>
        <li>符号检验只用“正/负”，<strong>不使用差值大小</strong>，因此对异常值稳健，但信息利用不充分，相对效率低于 Wilcoxon 符号秩检验。</li>
        <li>原假设成立时正负号概率为 \(1/2\)，前提是观测独立；配对样本要保证配对差异彼此独立。</li>
        <li>单侧检验不要把两侧概率相加；双侧检验才乘以 2。</li>
      </ul>
    `,
    example: {
      title: '两场联赛进球数：有显著差异吗？',
      source: '习题 2.4（1）',
      question: String.raw`配对比较两场联赛的进球数。剔除差值为 0 的观测后，有效差值 \(n=10\)，其中正号 7 个、负号 3 个。取 \(\alpha=0.05\)，判断两场联赛进球数是否存在显著差异。`,
      answer: String.raw`
        <p><strong>解：</strong>\(H_0\)：两场联赛进球数无差异；\(H_1\)：存在差异。</p>
        <p>\(S_+=7,S_-=3\)，取 \(S=\min(7,3)=3\)，\(n=10\)。精确双侧概率为</p>
        $$2P_{\text{binom}}(k\le 3\mid n=10,p=0.5)=2\sum_{k=0}^{3}\binom{10}{k}0.5^{10}=0.34375.$$
        <p>正态近似：</p>
        $$Z=\frac{7-5+\frac12}{\sqrt{10/4}}=1.581&lt;1.96.$$
        <p>两种方法都得到 \(p>0.05\)，故在 0.05 显著性水平下不能拒绝原假设，即两场联赛的进球数不存在显著差异。</p>
      `
    }
  },
  {
    id: 'wilcoxon-signed',
    no: 2,
    chapter: 2,
    title: 'Wilcoxon 符号秩检验',
    subtitle: 'Wilcoxon Signed-Rank Test',
    tags: ['单样本', '配对样本', '对称分布'],
    keywords: ['Wilcoxon符号秩', '配对差值', '正秩和', '负秩和', '对称中心'],
    scene: String.raw`
      <p>题干同时出现“<strong>配对</strong>”与“<strong>不仅看正负，还看差值大小</strong>”，或要检验单样本总体<strong>对称中心</strong>时，用 Wilcoxon 符号秩检验。</p>
      <ul>
        <li>配对设计：比较两种处理/两个时点的位置差异。</li>
        <li>单样本：检验总体中位数（更准确地说是对称中心）是否为 \(M_0\)。</li>
        <li>总体应连续且近似对称；若明显不对称，优先考虑符号检验或更稳健的方法。</li>
      </ul>
    `,
    principle: String.raw`
      <p>先取非零差值的绝对值 \(|D_i|\)，从小到大编秩；再把原来的正负号“贴”回秩上。原假设下差值关于 0 对称，正秩和与负秩和应当接近。若正、负秩和严重失衡，说明差值整体偏向一侧。</p>
      $$T_+=\sum_{\text{正差值}}R_i,\qquad T_-=\sum_{\text{负差值}}R_i.$$
    `,
    steps: String.raw`
      <ol>
        <li><strong>建立假设。</strong>\(H_0\)：差值对称中心为 0；\(H_1\)：不为 0（或按题意单侧）。</li>
        <li><strong>求差值、剔除零。</strong>\(D_i=X_i-Y_i\)（或 \(X_i-M_0\)），删除 \(D_i=0\)，有效样本量 \(n\)。</li>
        <li><strong>对绝对值编秩。</strong>按 \(|D_i|\) 从小到大编秩；相同绝对值取平均秩。零差值不参与编秩。</li>
        <li><strong>带符号求和。</strong>得到 \(T_+\)、\(T_-\)，取 \(T=\min(T_+,T_-)\)。</li>
        <li><strong>小样本。</strong>查 Wilcoxon 符号秩临界表；或计算双侧 \(p=2P(T\le T_{\text{obs}}\mid H_0)\)。</li>
        <li><strong>大样本。</strong>
        \[
        E(T_+)=\frac{n(n+1)}4,\qquad
        \operatorname{Var}(T_+)=\frac{n(n+1)(2n+1)}{24}
        \]
        有结时再减去 \(\sum(t_j^3-t_j)/48\)，其中 \(t_j\) 是第 \(j\) 组相同绝对值的个数。构造
        \[
        Z=\frac{T_+-E(T_+)}{\sqrt{\operatorname{Var}(T_+)}}.
        \]</li>
        <li><strong>判断。</strong>\(p\le\alpha\) 或 \(|Z|>z_{1-\alpha/2}\) 时拒绝 \(H_0\)。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>“差值绝对值编秩”是核心，<strong>不是对原始数据编秩</strong>。</li>
        <li>零差值剔除后 \(n\) 变小；报告时说明有效样本量。</li>
        <li>结取平均秩，并在大样本方差中做结修正。</li>
        <li>比符号检验利用了差值幅度，效率更高，但对称性假设更强。</li>
      </ul>
    `,
    example: {
      title: '两赛季进球数：Wilcoxon 符号秩',
      source: '习题 2.4（2）',
      question: String.raw`两赛季各取 10 支球队的进球数，差值依次为 \(10,-5,45,48,64,60,125,-7,-56,53\)。取 \(\alpha=0.05\)，检验两赛季进球数是否有显著差异。`,
      answer: String.raw`
        <p>差值无零。绝对值排序后：\(5,7,10,45,48,53,56,60,64,125\)，对应秩 \(1,\ldots,10\)。</p>
        <p>正差值 \(10,45,48,53,60,64,125\) 的秩为 \(3,4,5,6,8,9,10\)，故</p>
        $$T_+=3+4+5+6+8+9+10=45,\qquad T_-=1+2+7=10.$$
        <p>取 \(T=\min(T_+,T_-)=10\)。精确双侧概率</p>
        $$2P(T\le 10\mid n=10)\approx 0.084>0.05.$$
        <p>故在 0.05 水平下不能拒绝原假设，两赛季进球数不存在显著差异。</p>
      `
    }
  },
  {
    id: 'cox-stuart',
    no: 3,
    chapter: 2,
    title: 'Cox-Stuart 趋势检验',
    subtitle: 'Cox-Stuart Trend Test',
    tags: ['序列数据', '趋势', '配对符号'],
    keywords: ['Cox-Stuart', '趋势检验', '前后配对', '时间顺序', '单调趋势'],
    scene: String.raw`
      <p>题干给出一组<strong>按时间顺序排列</strong>的观测，问“是否存在上升或下降趋势”“随时间是否有趋势性变化”时，用 Cox-Stuart 趋势检验。</p>
      <ul>
        <li>数据必须按时间/顺序排列，关注的是<strong>单调趋势</strong>。</li>
        <li>本质是把序列前后两半配对，对差值符号做符号检验。</li>
        <li>不能识别先升后降等非线性、周期性波动。</li>
      </ul>
    `,
    principle: String.raw`
      <p>将序列分成前后两半，相距为 \(c=\lfloor n/2\rfloor\) 的观测一一配对，令 \(D_i=X_{i+c}-X_i\)。若没有单调趋势，正负差值大致各半；若存在上升趋势，正差值明显偏多。</p>
    `,
    steps: String.raw`
      <ol>
        <li>按原有时间顺序记录 \(X_1,\ldots,X_n\)，令 \(c=\lfloor n/2\rfloor\)。</li>
        <li>配成 \(X_i\) 与 \(X_{i+c}\)，得到 \(D_i=X_{i+c}-X_i\)；若 \(n\) 为奇数，中间一项不参与配对。</li>
        <li>统计 \(D_i>0\) 和 \(D_i&lt;0\) 的个数；\(D_i=0\) 剔除。</li>
        <li>令 \(S=\min(S_+,S_-)\)，按符号检验的二项分布计算 \(p\) 值，或大样本正态近似。</li>
        <li>备择假设为上升趋势时，看正号是否显著偏多；下降趋势看负号；双侧则两侧都算。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>配对方式按“固定间隔 \(c\)”理解，不要随意打乱顺序。</li>
        <li>只检验单调趋势；数据有季节波动或突变时，结论要谨慎。</li>
        <li>剔除零差值；若零差值很多，需说明有效样本量。</li>
      </ul>
    `,
    example: {
      title: '环保投入的上升趋势',
      source: '教材型微例',
      question: String.raw`某地连续 12 年的环保投入（亿元）为 \(12,15,13,18,20,19,23,25,24,28,30,29\)。取 \(\alpha=0.05\)，检验是否存在上升趋势。`,
      answer: String.raw`
        <p>\(n=12,c=6\)，配对为 \(X_i\) 与 \(X_{i+6}\)。差值为</p>
        $$23-12=11,\ 25-15=10,\ 24-13=11,\ 28-18=10,\ 30-20=10,\ 29-19=10.$$
        <p>六个差值全为正，\(S_+=6,S_-=0\)。双侧精确概率</p>
        $$2P_{\text{binom}}(S_+\ge 6\mid n=6,p=0.5)=2\cdot\frac{1}{2^6}=0.03125&lt;0.05.$$
        <p>拒绝“无趋势”，认为存在上升趋势。若题目为单侧“上升”备择，则 \(p=0.015625\)。考试先写清单侧/双侧。</p>
      `
    }
  },
  {
    id: 'runs',
    no: 4,
    chapter: 2,
    title: '随机游程检验',
    subtitle: 'Runs Test',
    tags: ['随机性', '0-1 序列', '游程'],
    keywords: ['游程检验', '随机性', '0-1序列', '游程数', '是否随机'],
    scene: String.raw`
      <p>题干问“<strong>序列是否随机</strong>”“观测是否随机排列”“机器装多装少是否随机”，且数据可转成 0-1 或正负二分类序列时，用游程检验。</p>
      <ul>
        <li>典型信号：按时间顺序的合格/不合格、正/负、高于/低于标准。</li>
        <li>游程数 \(R\) 太少说明同类聚集，太多说明交替过度，二者都偏离随机。</li>
      </ul>
    `,
    principle: String.raw`
      <p>把连续相同符号的一段称为一个游程。若序列随机，游程数既不会过少也不会过多。记 \(n_1\) 个“1”、\(n_0\) 个“0”，总样本量 \(N=n_1+n_0\)。原假设下</p>
      $$E(R)=\frac{2n_1n_0}{N}+1,$$
      $$\operatorname{Var}(R)=\frac{2n_1n_0(2n_1n_0-N)}{N^2(N-1)}.$$
    `,
    steps: String.raw`
      <ol>
        <li>写出二分类序列，数出 \(n_1,n_0\) 及游程数 \(R\)。</li>
        <li>小样本查游程临界表；注意查表符号和单双侧约定。</li>
        <li>大样本计算 \(E(R)\)、\(\operatorname{Var}(R)\) 和
        \[
        Z=\frac{R-E(R)}{\sqrt{\operatorname{Var}(R)}}.
        \]</li>
        <li>双侧检验 \(|Z|>z_{1-\alpha/2}\) 时拒绝随机性；或按精确分布算 \(p\) 值。</li>
        <li>结论：拒绝随机性时，结合实际序列判断是聚集（\(R\) 小）还是交替（\(R\) 大）。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>只能检验随机性，<strong>不能直接检验位置参数</strong>。</li>
        <li>分类标准要在看数据前确定；把“高于 500”记 +、“否则”记 − 时，等于 500 的处理要说明。</li>
        <li>游程数过小或过大都可能拒绝，别只做单侧。</li>
      </ul>
    `,
    example: {
      title: '装瓶容量：装多装少是否随机？',
      source: '习题 2.6',
      question: String.raw`随机抽取 20 瓶消毒液，容量（ml）见下表。以 500 ml 为界，高于记“+”，否则记“−”，检验机器装多装少是否随机。`,
      answer: String.raw`
        <p>20 个容量依次为：509, 505, 502, 501, 493, 498, 497, 502, 504, 506, 505, 508, 498, 495, 496, 507, 506, 507, 508, 505。</p>
        <p>符号序列：\(++++\)、\(---\)、\(+++++\)、\(---\)、\(+++++\)，故</p>
        $$n_1=14,\quad n_0=6,\quad R=5.$$
        <p>查表：\(r_L=5\)，\(R\le r_L\)，拒绝原假设，故不随机。</p>
        <p>正态近似：</p>
        $$E(R)=\frac{2\cdot14\cdot6}{20}+1=9.4,$$
        $$\operatorname{Var}(R)=\frac{2\cdot14\cdot6(2\cdot14\cdot6-20)}{20^2\cdot19}\approx3.2716,\quad sd(R)\approx1.809,$$
        $$Z=\frac{5-9.4}{1.809}\approx-2.432&lt;-1.96.$$
        <p>精确分布 \(p\approx0.0346&lt;0.05\)。结论一致：拒绝“装多装少随机”。</p>
      `
    }
  },
  {
    id: 'chi-gof',
    no: 5,
    chapter: 2,
    title: '卡方拟合优度检验',
    subtitle: 'Chi-square Goodness-of-Fit',
    tags: ['单样本', '分布拟合', '分类频数'],
    keywords: ['拟合优度', '期望频数', '理论频数', '卡方', '均匀分布', '是否有关'],
    scene: String.raw`
      <p>题干给出一组分类频数，问“是否服从某个理论分布”“各季节发病人数是否均匀”“比例是否符合预期”，用卡方拟合优度检验。</p>
      <ul>
        <li>检验一个总体是否服从指定分布，或各类别概率是否等于给定比例。</li>
        <li>可以接受离散分布、分组后的连续分布；样本量要足够。</li>
        <li>题干若给“发病率是否与季节有关”，且只有一个变量（季节）与总人数，通常转化为“四个季节是否均匀”的拟合优度问题。</li>
      </ul>
    `,
    principle: String.raw`
      <p>比较实际频数 \(O_i\) 与理论期望频数 \(E_i=np_i\) 的差距：</p>
      $$\chi^2=\sum_{i=1}^{k}\frac{(O_i-E_i)^2}{E_i}.$$
      <p>原假设下理论频数应与实际频数接近；统计量过大则拒绝指定分布。</p>
    `,
    steps: String.raw`
      <ol>
        <li><strong>建立假设。</strong>\(H_0\)：总体服从指定分布/各类概率为给定值；\(H_1\)：不服从。</li>
        <li><strong>求期望频数。</strong>\(E_i=np_i\)；若 \(E_i&lt;5\)，合并相邻类别或改用精确方法。</li>
        <li><strong>计算统计量。</strong>\(\chi^2=\sum (O_i-E_i)^2/E_i\)。</li>
        <li><strong>自由度。</strong>\(df=k-1-m\)，其中 \(k\) 为合并后的类别数；若用样本估计了 \(m\) 个参数，再扣 \(m\)。</li>
        <li><strong>判断。</strong>\(\chi^2>\chi^2_{1-\alpha}(df)\) 或 \(p\le\alpha\) 时拒绝 \(H_0\)。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>\(E_i\ge5\) 是常用经验准则；不满足时合并类别，别硬套公式。</li>
        <li>自由度不是 \(k\)：估计参数要扣自由度，这一点最易错。</li>
        <li>拒绝的是“服从指定分布”，不等于证明某个具体备择分布成立。</li>
        <li>拟合优度是单样本问题；若是“两个分类变量是否独立”，应走列联表独立性检验。</li>
      </ul>
    `,
    example: {
      title: '抑郁症发病是否有季节性？',
      source: '习题 2.15（第 2 版 2.14）',
      question: String.raw`过去五年某医院首次确诊抑郁症人数：春季 495，夏季 503，秋季 491，冬季 581，合计 2070。取 \(\alpha=0.05\)，问发病率是否与季节有关。`,
      answer: String.raw`
        <p>若与季节无关，四个季节应均匀分布，故</p>
        \[
        H_0:\text{发病率与季节无关}\leftrightarrow H_1:\text{与季节有关},\qquad
        E_i=2070\times\frac14=517.5.
        \]
        $$\chi^2=\frac{(495-517.5)^2+(503-517.5)^2+(491-517.5)^2+(581-517.5)^2}{517.5}\approx10.533.$$
        <p>\(df=4-1=3\)，\(\chi^2_{0.95}(3)=7.815\)。因为 \(10.533>7.815\)（\(p\approx0.0145&lt;0.05\)），拒绝原假设，认为发病率与季节有关。</p>
      `
    }
  },
  {
    id: 'ks-one',
    no: 6,
    chapter: 2,
    title: 'K-S 单样本检验',
    subtitle: 'Kolmogorov-Smirnov Test',
    tags: ['单样本', '连续分布', '经验分布'],
    keywords: ['K-S', 'Kolmogorov', '经验分布', '最大差值', '指定分布'],
    scene: String.raw`
      <p>题干给出一组原始数据，问“是否服从某连续分布”，且不要求先把数据分组，可用 K-S 单样本检验。</p>
      <ul>
        <li>适合连续分布；不需要人为分组。</li>
        <li>与卡方拟合优度相比，K-S 直接比较经验分布函数与理论分布函数，小样本也可用。</li>
        <li>若参数由样本估计，需查修正临界值或使用专门的参数估计后检验。</li>
      </ul>
    `,
    principle: String.raw`
      <p>设经验分布函数为 \(F_n(x)\)，理论分布为 \(F_0(x)\)。原假设成立时，二者之差应处处较小。检验统计量是二者的最大绝对差：</p>
      $$D_n=\sup_x|F_n(x)-F_0(x)|.$$
      <p>\(D_n\) 越大，越不支持原假设。</p>
    `,
    steps: String.raw`
      <ol>
        <li>将样本升序排列 \(x_{(1)}\le\cdots\le x_{(n)}\)，计算 \(F_n(x_{(i)})=i/n\)。</li>
        <li>计算理论值 \(F_0(x_{(i)})\)（注意使用题干指定的分布参数）。</li>
        <li>计算
        \[
        D^+=\max_i\left(\frac in-F_0(x_{(i)})\right),\qquad
        D^-=\max_i\left(F_0(x_{(i)})-\frac{i-1}{n}\right),
        \]
        \[
        D_n=\max(D^+,D^-).
        \]</li>
        <li>查 K-S 临界表；\(D_n\) 大于临界值或 \(p\le\alpha\) 时拒绝 \(H_0\)。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>必须用连续分布的原假设；离散分布下 \(D\) 的分布不同，临界值不能直接查同一张表。</li>
        <li>若均值和方差由样本估计，不能再按“参数已知”的临界值判断。</li>
        <li>K-S 对分布整体形状敏感，但对尾部的敏感程度不如专门检验；结论要结合图形。</li>
      </ul>
    `,
    example: {
      title: '5 个观测值是否服从均匀分布？',
      source: '教材型微例',
      question: String.raw`样本 \(0.12,0.35,0.48,0.76,0.91\)。取 \(\alpha=0.05\)，检验总体是否服从 \(U(0,1)\)。`,
      answer: String.raw`
        <p>排序后 \(x_{(i)}=0.12,0.35,0.48,0.76,0.91\)，\(F_0(x)=x\)。计算 \(F_n=i/5\) 与 \(F_0(x)\)：</p>
        <p>\(D^+=\max(0.2-0.12,\ 0.4-0.35,\ 0.6-0.48,\ 0.8-0.76,\ 1-0.91)=0.12\)。</p>
        <p>\(D^-=\max(0.12-0,\ 0.35-0.2,\ 0.48-0.4,\ 0.76-0.6,\ 0.91-0.8)=0.16\)。</p>
        <p>故 \(D_5=0.16\)。查 K-S 表，\(D_{5,0.95}\approx0.565\)，\(0.16&lt;0.565\)，不能拒绝 \(U(0,1)\) 假设。样本量只有 5，结论的把握有限。</p>
      `
    }
  },
  {
    id: 'ci-order',
    no: 7,
    chapter: 2,
    title: '中位数置信区间：顺序统计量法',
    subtitle: 'Order-statistic Confidence Interval',
    tags: ['置信区间', '中位数', '分布自由'],
    keywords: ['顺序统计量', '中位数置信区间', '覆盖概率', '二项分布', 'X(K1)'],
    scene: String.raw`
      <p>题干要求“<strong>用顺序统计量构造中位数的 95% 置信区间</strong>”，并给出样本量、排序后的数据或二项分布输出时，用顺序统计量法。</p>
      <ul>
        <li>单样本位置参数（中位数/分位数）的分布自由置信区间。</li>
        <li>不需要假设正态；只需要样本独立同分布、总体连续。</li>
      </ul>
    `,
    principle: String.raw`
      <p>样本中位数落在两个顺序统计量 \(X_{(r)}\) 与 \(X_{(s)}\) 之间，当且仅当“小于总体中位数的样本个数”落在相应范围内。令 \(B\sim\operatorname{Bin}(n,1/2)\)，区间 \([X_{(k)},X_{(n-k+1)}]\) 的覆盖概率为</p>
      $$P(k\le B\le n-k).$$
      <p>选取使覆盖概率不低于 \(1-\alpha\) 的 \(k\)，即可得到中位数的分布自由置信区间。若有多个候选，教材还讨论了“在所有覆盖概率达标的区间中选长度最短者”。</p>
    `,
    steps: String.raw`
      <ol>
        <li>将样本升序排列：\(X_{(1)}\le\cdots\le X_{(n)}\)。</li>
        <li>取 \(p=0.5\)，令 \(B\sim\operatorname{Bin}(n,0.5)\)。寻找 \(K_1\)，使
        \[
        P(K_1\le B\le n-K_1)\ge1-\alpha.
        \]</li>
        <li>输出置信下限 \(L=X_{(K_1)}\)，上限 \(U=X_{(n-K_1+1)}\)。</li>
        <li>等价的 R 代码思路：用 <code>pbinom(n-k,n,0.5)-pbinom(k,n,0.5)</code> 从两端向中间搜索；课件中的循环变量与停止规则要照抄，别写错下标。</li>
        <li>若要多选优，枚举所有 \(1\le r&lt;s\le n\) 的区间，保留覆盖概率 \(\ge1-\alpha\) 的候选，选择长度 \(X_{(s)}-X_{(r)}\) 最短者。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li><strong>两种口径要分清：</strong>第六周循环代码按对称区间 \([X_{(K_1)},X_{(n-K_1+1)}]\) 得 \(K_1=4\)，输出 \([62,82]\)；课堂“两步法”枚举所有覆盖率 ≥95% 的候选，最短为 \([X_{(5)},X_{(13)}]=[65,82]\)。考试按题干要求选择。</li>
        <li>下标从 1 开始；\(K_1\) 至少为 1。</li>
        <li>离散总体/重复值会使实际覆盖概率偏保守，报告时说明“至少 95%”。</li>
        <li>若只求“一个 95% 区间”，不必追求最短；若题干强调“最短”，需保留所有候选再比较。</li>
        <li>样本量很小时可能无法得到 95% 覆盖的区间，需增大样本或降低置信水平。</li>
      </ul>
    `,
    example: {
      title: '16 名学生的体测成绩',
      source: '第六周（1）',
      question: String.raw`16 名学生的成绩为 82, 53, 70, 73, 103, 71, 69, 80, 54, 38, 87, 91, 62, 75, 65, 77。用顺序统计量构造中位数的 95% 置信区间。`,
      answer: String.raw`
        <p>排序：\(38,53,54,62,65,69,70,71,73,75,77,80,82,87,91,103\)。</p>
        <p>\(n=16\)，按二项分布搜索得 \(K_1=4\)，\(n-K_1+1=13\)。因此</p>
        $$[X_{(4)},X_{(13)}]=[62,82].$$
        <p>课件输出：<code>K1=4, n-K1+1=13, c(L1,U1) [1] 62 82</code>。覆盖概率 \(P(4\le B\le12)\approx0.9788>0.95\)。</p>
        <p><strong>注意：</strong>这是第六周循环代码的对称口径；课堂“两步法”若在所有覆盖率 ≥95% 的候选中取最短，会得到 \([X_{(5)},X_{(13)}]=[65,82]\)。考试按题干问的是“代码输出”还是“最短区间”来写。</p>
      `
    }
  },
  {
    id: 'ci-walsh',
    no: 8,
    chapter: 2,
    title: '中位数置信区间：Walsh 平均法',
    subtitle: 'Walsh Average Confidence Interval',
    tags: ['置信区间', '中位数', 'Walsh 平均'],
    keywords: ['Walsh', 'Walsh平均', '成对平均', '中位数置信区间', 'Hodges-Lehmann'],
    scene: String.raw`
      <p>题干要求“<strong>用 Walsh 平均法</strong>求中位数的置信区间”，或要求给出 Hodges-Lehmann 位置估计时，用 Walsh 平均法。</p>
      <ul>
        <li>把样本两两（含自身）取平均，得到 Walsh 平均集合。</li>
        <li>对 Walsh 平均排序，再按顺序统计量的二项分布方法取区间。</li>
      </ul>
    `,
    principle: String.raw`
      <p>定义 Walsh 平均</p>
      $$W_{ij}=\frac{X_i+X_j}{2},\qquad 1\le i\le j\le n.$$
      <p>一共有 \(N_L=n(n+1)/2\) 个 Walsh 平均。Walsh 平均的中位数是总体中位数的 Hodges-Lehmann 估计；对 Walsh 平均排序后，可用与顺序统计量相同的方法构造置信区间。</p>
    `,
    steps: String.raw`
      <ol>
        <li>生成所有 \(W_{ij}=(X_i+X_j)/2\ (i\le j)\)，共 \(N_L=n(n+1)/2\) 个。</li>
        <li>将 \(W_{ij}\) 从小到大排序。</li>
        <li>令 \(B\sim\operatorname{Bin}(N_L,0.5)\)，寻找 \(K_1\)，使
        \[
        P(K_1\le B\le N_L-K_1)\ge1-\alpha.
        \]</li>
        <li>置信区间为
        \[
        [W_{(K_1)},\ W_{(N_L-K_1+1)}].
        \]</li>
        <li>Walsh 平均的中位数可作为中位数的一个点估计。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>Walsh 平均个数是 \(O(n^2)\) 级，样本很大时（如 \(n=799\)）有 319600 个，计算前先确认内存与代码效率。</li>
        <li>重复值会产生相同 Walsh 平均，排序后取区间下标即可，不必人为加扰动。</li>
        <li>该方法常与“顺序统计量法”一起考；注意两者的样本量分别是 \(n\) 与 \(N_L\)。</li>
      </ul>
    `,
    example: {
      title: '16 名学生成绩：Walsh 平均区间',
      source: '第六周（2）',
      question: String.raw`沿用 16 名学生体测成绩，用 Walsh 平均法求中位数的 95% 置信区间。`,
      answer: String.raw`
        <p>\(n=16\)，Walsh 平均个数 \(N_L=16\times17/2=136\)，排序后中位数为 72。</p>
        <p>按二项分布搜索得 \(K_1=56\)，\(N_L-K_1+1=81\)。排序后的第 56 个与第 81 个 Walsh 平均约为 70.0 与 74.5，因此</p>
        $$[W_{(56)},W_{(81)}]=[70.0,74.5].$$
        <p>课件输出：<code>median(walsh.score) [1] 72</code>，<code>IK=56</code>，<code>NL-IK+1 [1] 81</code>，<code>c(L2,U2) [1] 70.0 74.5</code>。Walsh 平均的中位数 72 也是一个位置估计。</p>
      `
    }
  },
  {
    id: 'ci-bootstrap',
    no: 9,
    chapter: 2,
    title: '中位数置信区间：Bootstrap 法',
    subtitle: 'Bootstrap Confidence Interval',
    tags: ['置信区间', '中位数', '重抽样'],
    keywords: ['Bootstrap', '自助法', '重抽样', 'TBoot', '标准误', '置信区间'],
    scene: String.raw`
      <p>题干要求“<strong>Bootstrap 置信区间</strong>”“重抽样求中位数区间”，或分布未知、样本量不足以使用正态近似时，可用 Bootstrap。</p>
      <ul>
        <li>对原始样本有放回地重复抽样，每次样本量仍为 \(n\)。</li>
        <li>重复 \(B\) 次，得到 \(B\) 个中位数，用其标准差估计标准误，再构造正态置信区间。</li>
      </ul>
    `,
    principle: String.raw`
      <p>用经验分布代替未知总体分布。每次从原始样本中有放回抽取 \(n\) 个观测，计算统计量 \(\hat\theta_b^*\)。当 \(B\) 足够大时，\(\hat\theta_b^*\) 的离散程度近似反映 \(\hat\theta\) 的抽样误差。</p>
      $$\widehat{se}_{boot}=\sqrt{\frac{1}{B-1}\sum_{b=1}^{B}(\hat\theta_b^*-\bar\theta^*)^2}.$$
      <p>正态近似区间：\(\hat\theta\pm z_{1-\alpha/2}\widehat{se}_{boot}\)。</p>
    `,
    steps: String.raw`
      <ol>
        <li>计算原始样本统计量 \(\hat\theta\)（本题为中位数）。</li>
        <li>设定重抽次数 \(B\)（常用 1000、5000），最好先 <code>set.seed()</code> 保证可复现。</li>
        <li>对每个 \(b=1,\ldots,B\)：有放回抽 \(n\) 个观测，计算 \(\hat\theta_b^*\)。</li>
        <li>计算 Bootstrap 标准误 \(sd(\hat\theta_b^*)\)。</li>
        <li>正态区间：\(\hat\theta\pm z_{1-\alpha/2}sd(\hat\theta_b^*)\)。</li>
        <li>也可进一步计算百分位区间、枢轴区间；但题干指定“正态置信区间”时就按正态公式作答。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>Bootstrap 依赖原始样本能代表总体；极端小样本或强依赖结构下要谨慎。</li>
        <li>重抽必须<strong>有放回</strong>，每次样本量仍为 \(n\)。</li>
        <li>随机结果会波动，报告时写清 \(B\)、随机种子（若有）与软件输出。</li>
        <li>中位数在离散/大量重复值下可能出现退化区间（上下限相同），要结合数据解释。</li>
      </ul>
    `,
    example: {
      title: '16 名学生成绩：Bootstrap 正态区间',
      source: '第六周（3）',
      question: String.raw`沿用 16 名学生成绩，取 \(B=1000\)，用 Bootstrap 正态法求中位数的 95% 置信区间。`,
      answer: String.raw`
        <p>原始样本中位数 \(\hat M=72\)。课件代码重抽 1000 次，计算所得中位数的标准差，得到</p>
        $$[L_3,U_3]=[72+z_{0.025}\widehat{se}_{boot},\ 72+z_{0.975}\widehat{se}_{boot}]
        =[64.73135,\ 79.26865].$$
        <p>课件输出为 <code>[1] 64.73135 79.26865</code>。注意 <code>qnorm(0.025)</code> 为负值，所以下限是 \(\hat M+\) 负数、上限是 \(\hat M-\) 负数。</p>
      `
    }
  },
  {
    id: 'brown-mood',
    no: 10,
    chapter: 3,
    title: 'Brown-Mood 中位数检验',
    subtitle: 'Brown-Mood Median Test',
    tags: ['两独立样本', '中位数', '2×2 列联表'],
    keywords: ['Brown-Mood', '中位数检验', '合并中位数', '两组独立', '2×2'],
    scene: String.raw`
      <p>题干是“<strong>两组独立样本</strong>比较<strong>中位数</strong>”，允许偏态，且只关心各组高于/低于合并中位数的个数时，用 Brown-Mood 中位数检验。</p>
      <ul>
        <li>不要求正态、不要求对称。</li>
        <li>只使用“高于/低于共同中位数”的二元信息，损失较多秩信息，效率低于 Mann-Whitney。</li>
        <li>小样本时用 Fisher 精确检验代替卡方近似。</li>
      </ul>
    `,
    principle: String.raw`
      <p>把两组样本合并，求合并中位数 \(M\)。若两组总体中位数相同，则每组高于 \(M\) 的比例应大致相同。将数据按“组别 × 是否高于 \(M\)”整理成 \(2\times2\) 列联表，用卡方或 Fisher 精确检验判断两组比例差异。</p>
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：两组总体中位数相同；\(H_1\)：不同（或按题意单侧）。</li>
        <li>合并两组，排序，求合并中位数 \(M\)。</li>
        <li>对每组统计“大于 \(M\)”和“不大于 \(M\)”的频数，列 \(2\times2\) 表。</li>
        <li>计算卡方统计量；若期望频数小，用 Fisher 精确检验。</li>
        <li>\(p\le\alpha\) 或卡方大于临界值时拒绝 \(H_0\)。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>合并中位数的位置很关键；样本量为偶数时取中间两数的平均。</li>
        <li>很多数据等于 \(M\) 时，二分方式会影响结果，报告时说明“大于/不大于”的约定。</li>
        <li>它只检验中位数位置，不能替代 Mann-Whitney 对整体位置平移的检验。</li>
      </ul>
    `,
    example: {
      title: '两组评分的中位数差异',
      source: '教材型微例',
      question: String.raw`A 组：1, 2, 3, 4, 8；B 组：5, 6, 7, 9, 10。取 \(\alpha=0.05\)，用 Brown-Mood 检验判断两组中位数是否相同。`,
      answer: String.raw`
        <p>合并排序：1,2,3,4,5,6,7,8,9,10，合并中位数 \(M=5.5\)。</p>
        <p>按“大于/不大于”统计：A 组大于 1、不大于 4；B 组大于 4、不大于 1，列联表为</p>
        $$\begin{pmatrix}4&1\\1&4\end{pmatrix}.$$
        <p>卡方（未校正）\(\chi^2=3.6\)，\(df=1\)，\(p\approx0.058\)。Fisher 精确双侧 \(p\approx0.206\)。两种方法均 \(p>0.05\)，不能拒绝两组中位数相同。</p>
      `
    }
  },
  {
    id: 'wmw',
    no: 11,
    chapter: 3,
    title: 'Wilcoxon-Mann-Whitney 秩和检验',
    subtitle: 'Wilcoxon-Mann-Whitney Test',
    tags: ['两独立样本', '位置', '秩和'],
    keywords: ['Mann-Whitney', 'Wilcoxon秩和', 'U检验', '两组独立', '位置平移', '秩和'],
    scene: String.raw`
      <p>题干是“<strong>两组独立样本</strong>比较<strong>位置</strong>（中位数/分布位置）”，数据至少有序、通常连续时，用 W-M-W 秩和检验。</p>
      <ul>
        <li>最常见：实验组 vs 对照组，处理组 vs 未处理组。</li>
        <li>若只问“两组中位数是否相同”且分布形状差异大，Brown-Mood 更直接；若关心整体位置平移，W-M-W 更有力。</li>
        <li>标准位置检验默认两组分布形状、尺度相同，只差一个位置平移。</li>
      </ul>
    `,
    principle: String.raw`
      <p>把两组样本混合，从小到大编秩；相同值取平均秩。原假设下两组秩和应与样本量成比例。若一组秩和明显偏大，说明该组整体位置更高。</p>
      $$W_1=R_1,\qquad U_1=W_1-\frac{n_1(n_1+1)}2,\qquad U_2=n_1n_2-U_1.$$
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0:F_1=F_2\)；\(H_1\)：位置不同/一方右移（按题意）。</li>
        <li>混合两组，升序编秩，结取平均秩；计算两组秩和 \(R_1,R_2\)。</li>
        <li>计算 \(U_1=R_1-\frac{n_1(n_1+1)}2\)，\(U_2=n_1n_2-U_1\)；取 \(U=\min(U_1,U_2)\)。</li>
        <li>小样本查 Mann-Whitney 表；大样本用
        \[
        Z=\frac{W_1-\frac{n_1n_2}{2}}{\sqrt{\frac{n_1n_2(n_1+n_2+1)}{12}}}
        \]
        有结时方差改为
        \[
        \frac{n_1n_2}{12}\left[(N+1)-\frac{\sum(t_j^3-t_j)}{N(N-1)}\right].
        \]</li>
        <li>双侧 \(|Z|>z_{1-\alpha/2}\) 或 \(p\le\alpha\) 时拒绝 \(H_0\)。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>报告 \(W\) 时必须说明是<strong>哪一组的秩和</strong>；U 与 W 是等价写法。</li>
        <li>结取平均秩，大样本务必做结修正；否则标准误偏大或偏小。</li>
        <li>拒绝“位置相同”不等同于“中位数不同”，除非额外假定两组分布形状相同。</li>
        <li>不能把配对数据误用成两组独立样本。</li>
      </ul>
    `,
    example: {
      title: '使用毒品是否增强攻击性？',
      source: '习题 3.1',
      question: String.raw`A 组使用安慰剂，得分 \(10,8,12,16,5,9,7,11,6\)；B 组使用毒品，得分 \(12,15,20,18,13,14,9,16\)。取 \(\alpha=0.05\)，检验 B 组攻击性是否更强。`,
      answer: String.raw`
        <p>\(m=9,n=8\)。混合编秩后 A 组秩和为 \(W_A=54.5\)，B 组为 \(W_B=98.5\)。</p>
        $$W=W_A-\frac{m(m+1)}2=54.5-\frac{9\cdot10}2=9.5.$$
        <p>原假设下 \(E(W)=mn/2=36\)。结出现在 9、12、16，每个结的 \(t=2\)，\(\sum(t^3-t)=3\times(8-2)=18\)。</p>
        $$Var(W)=\frac{mn(m+n+1)}{12}-\frac{mn\sum(t^3-t)}{12(m+n)(m+n-1)}
        =\frac{9\cdot8\cdot18}{12}-\frac{9\cdot8\cdot18}{12\cdot17\cdot16}\approx107.603.$$
        $$Z=\frac{9.5-36}{\sqrt{107.603}}\approx-2.555&lt;-1.645.$$
        <p>故拒绝 \(H_0\)，认为使用毒品的 B 组攻击性更强（软件精确单侧 \(p\approx0.006097\)）。</p>
      `
    }
  },
  {
    id: 'mood',
    no: 12,
    chapter: 3,
    title: 'Mood 尺度检验',
    subtitle: 'Mood Test for Scale',
    tags: ['两独立样本', '尺度', '方差'],
    keywords: ['Mood检验', '尺度检验', '离散程度', '方差', '秩'],
    scene: String.raw`
      <p>题干比较的是两组的“<strong>离散程度/波动大小/方差</strong>”，而不是均值或中位数高低，且为两组独立样本时，用 Mood 尺度检验。</p>
      <ul>
        <li>典型问法：哪组更分散、哪组更稳定、方差是否相同。</li>
        <li>先确认不是位置差异；若两组位置明显不同，Mood 可能把位置差异误判为尺度差异。</li>
      </ul>
    `,
    principle: String.raw`
      <p>混合两组并编秩。若两组尺度相同，各组秩应较均匀地分布在混合秩的两端；若一组更分散，该组会更多地占据两端的高、低秩，其“秩到中心距离的平方和”会偏大。</p>
      $$M=\sum_{i\in G_1}\left(R_i-\frac{N+1}{2}\right)^2.$$
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：两组尺度相同；\(H_1\)：尺度不同。</li>
        <li>混合两组数据，升序编秩，结取平均秩，\(N=n_1+n_2\)。</li>
        <li>计算第一组的
        \[
        M=\sum_{i\in G_1}\left(R_i-\frac{N+1}{2}\right)^2.
        \]</li>
        <li>当 \(H_0\) 成立时
        \[
        E(M)=\frac{n_1(N^2-1)}{12},\qquad
        Var(M)=\frac{n_1n_2(N+1)(N^2-4)}{180}.
        \]
        <strong>示例中若用未校正公式</strong>，直接用上述方差；有结时需做结修正，考试按课件公式。</li>
        <li>\[
        Z=\frac{M-E(M)}{\sqrt{Var(M)}};
        \] 双侧 \(|Z|>z_{1-\alpha/2}\) 时拒绝尺度相同的假设。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li><strong>Mood 检验是尺度检验，不是位置检验</strong>，这是简答高频点。</li>
        <li>若两组中位数差异明显，先做位置检验；否则尺度结论可能被污染。</li>
        <li>大样本正态近似；样本很小时应使用精确/随机化方法。</li>
      </ul>
    `,
    example: {
      title: '两组数据的波动性比较',
      source: '教材型微例',
      question: String.raw`A 组：1, 2, 3, 8, 9；B 组：4, 5, 6, 7, 10。取 \(\alpha=0.05\)，检验两组尺度是否相同。`,
      answer: String.raw`
        <p>混合排序：1(A),2(A),3(A),4(B),5(B),6(B),7(B),8(A),9(A),10(B)。A 组秩为 \(1,2,3,8,9\)，\(N=10\)。</p>
        $$M=(1-5.5)^2+(2-5.5)^2+(3-5.5)^2+(8-5.5)^2+(9-5.5)^2=57.25.$$
        $$E(M)=\frac{5(100-1)}{12}=41.25,\qquad Var(M)=\frac{5\cdot5\cdot11\cdot96}{180}=146.67.$$
        $$Z=\frac{57.25-41.25}{\sqrt{146.67}}\approx1.321&lt;1.96.$$
        <p>故不能拒绝两组尺度相同。</p>
      `
    }
  },
  {
    id: 'moses',
    no: 13,
    chapter: 3,
    title: 'Moses 尺度检验',
    subtitle: 'Moses Test for Scale',
    tags: ['两独立样本', '尺度', '稳健'],
    keywords: ['Moses', '尺度检验', '子组', '组内平方和', '异常值'],
    scene: String.raw`
      <p>题干比较两组<strong>离散程度</strong>，且担心异常值、希望方法对异常值稳健时，可考虑 Moses 尺度检验。</p>
      <ul>
        <li>与 Mood 检验相比，Moses 通过对每组随机分成若干子组，减少单个极端值对整体结论的支配。</li>
        <li>考试中多考“适用场景”，完整计算题出现概率相对低。</li>
      </ul>
    `,
    principle: String.raw`
      <p>把每组随机分成若干个大小相近的子组，计算每个子组的组内平方和（或极差）等“组内波动”统计量。若某组总体更分散，其子组内平方和往往更大。再比较两组子组统计量的分布（常用 Mann-Whitney 秩和检验）。</p>
    `,
    steps: String.raw`
      <ol>
        <li>确定子组大小 \(m\)，使每组能分成若干个大小相近的子组（具体取值按课件/题目）。</li>
        <li>对每组进行随机分组，计算每个子组的组内平方和等尺度统计量。</li>
        <li>把两组子组统计量视为两个独立样本，做 Mann-Whitney 秩和检验。</li>
        <li>若统计量显著偏向某一组，则拒绝“两组尺度相同”。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>分组是随机的，结果会随随机种子变化；考试若未给随机分组方案，通常只考思想与适用场景。</li>
        <li>Moses 是尺度检验，不是位置检验。</li>
        <li>子组大小不能太小，否则组内平方和自由度不足、检验效率低。</li>
      </ul>
    `,
    example: {
      title: '什么时候想到 Moses？',
      source: '方法辨析',
      question: String.raw`两组数据都有少量极端值，题目要比较“波动大小”，应选 Mood 还是 Moses？`,
      answer: String.raw`
        <p>若强调对异常值稳健，优先考虑 Moses：它先把数据拆成子组，单个极端值只影响所在子组，不会像直接对原始数据编秩那样主导结果。Mood 计算简单、考试更常考，但对位置差异和异常值较敏感。两者都属于<strong>尺度检验</strong>，不是位置检验。</p>
      `
    }
  },
  {
    id: 'kw',
    no: 14,
    chapter: 4,
    title: 'Kruskal-Wallis H 检验',
    subtitle: 'Kruskal-Wallis Test',
    tags: ['多组独立', '位置', '秩和'],
    keywords: ['Kruskal-Wallis', 'H检验', '多组独立', '单因素方差', '至少一组不同'],
    scene: String.raw`
      <p>题干有“<strong>三组及以上独立样本</strong>，比较位置是否相同”，是非参数版单因素方差分析，用 Kruskal-Wallis H 检验。</p>
      <ul>
        <li>多组独立设计：不同剂量、不同地区、不同处理组。</li>
        <li>如果组别有自然顺序（低剂量→中剂量→高剂量），优先考虑 Jonckheere-Terpstra 检验，效率更高。</li>
      </ul>
    `,
    principle: String.raw`
      <p>把所有组的观测混合编秩。若各组位置相同，各组的平均秩应接近；若某组秩和特别大或特别小，说明位置有差异。</p>
      $$H=\frac{12}{N(N+1)}\sum_{i=1}^{k}\frac{R_i^2}{n_i}-3(N+1).$$
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：\(k\) 个总体位置相同；\(H_1\)：至少有两组不同。</li>
        <li>全部样本混合升序编秩，结取平均秩；求各组秩和 \(R_i\)、样本量 \(n_i\)，\(N=\sum n_i\)。</li>
        <li>计算 \(H\)。有结时修正
        \[
        C=1-\frac{\sum(t_j^3-t_j)}{N^3-N},\qquad H_c=\frac{H}{C}.
        \]</li>
        <li>\(df=k-1\)，大样本下 \(H\) 近似服从 \(\chi^2(k-1)\)。</li>
        <li>\(H>\chi^2_{1-\alpha}(k-1)\) 或 \(p\le\alpha\) 时拒绝 \(H_0\)。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>拒绝原假设只说明“至少两组不同”，不能直接说每两组都不同；需要事后多重比较（教材有说明）。</li>
        <li>所有样本混合编秩，这是与 Friedman 的根本区别。</li>
        <li>有结要做修正；各组样本量可以不等。</li>
      </ul>
    `,
    example: {
      title: '三组独立样本的位置比较',
      source: '教材型补例',
      question: String.raw`三组数据：A \(12,15,14,13,16\)；B \(18,20,17,19,21\)；C \(25,22,24,23,26\)。取 \(\alpha=0.05\)，用 Kruskal-Wallis 检验三组位置是否相同。`,
      answer: String.raw`
        <p>三组无重叠，混合编秩后 A 组秩和 \(R_A=1+2+3+4+5=15\)，B 组 \(R_B=40\)，C 组 \(R_C=65\)，\(N=15\)。</p>
        $$H=\frac{12}{15\cdot16}\left(\frac{15^2}{5}+\frac{40^2}{5}+\frac{65^2}{5}\right)-3\cdot16
        =12.5.$$
        <p>\(df=2\)，\(\chi^2_{0.95}(2)=5.991\)。\(H=12.5>5.991\)（\(p\approx0.00193&lt;0.05\)），拒绝原假设，三组位置不完全相同。</p>
      `
    }
  },
  {
    id: 'jt',
    no: 15,
    chapter: 4,
    title: 'Jonckheere-Terpstra 检验',
    subtitle: 'Jonckheere-Terpstra Test',
    tags: ['多组独立', '有序备择', '趋势'],
    keywords: ['Jonckheere', 'Terpstra', '有序备择', '剂量', '递增趋势'],
    scene: String.raw`
      <p>题干有“<strong>多组独立样本</strong>”，且组别有<strong>自然顺序</strong>，备择假设是“随组别增加，位置递增/递减”（如剂量越高，指标越大），用 Jonckheere-Terpstra 检验。</p>
      <ul>
        <li>例如：低、中、高三个剂量组，预期反应递增。</li>
        <li>若组别没有顺序，或只想检验“是否有差异”，用 Kruskal-Wallis。</li>
      </ul>
    `,
    principle: String.raw`
      <p>对任意两组 \(i&lt;j\) 计算 Mann-Whitney 计数 \(U_{ij}\)：第 \(i\) 组的观测小于第 \(j\) 组观测的配对个数（结算 \(1/2\)）。把所有 \(U_{ij}\) 相加得到 \(J\)。若位置随组别递增，\(J\) 会偏大。</p>
    `,
    steps: String.raw`
      <ol>
        <li>建立有序假设：\(H_0\)：各组位置相同；\(H_1\)：位置按组别递增（或递减）。</li>
        <li>对每一对 \(i&lt;j\)，计算 \(U_{ij}=\#\{X_{i a}&lt;X_{j b}\}+\frac12\#\{X_{i a}=X_{j b}\}\)。</li>
        <li>\(J=\sum_{i&lt;j}U_{ij}\)。原假设下
        \[
        E(J)=\frac{N^2-\sum n_i^2}{4},\qquad
        Var(J)=\frac{N^2(2N+3)-\sum n_i^2(2n_i+3)}{72}.
        \]</li>
        <li>\[
        Z=\frac{J-E(J)}{\sqrt{Var(J)}}.
        \]</li>
        <li>按单侧备择判断：递增看 \(Z\) 是否过大，递减看是否过小。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>备择假设必须是有序的；不要用它做无序多组比较。</li>
        <li>组别顺序要在看数据前由设计决定，不能按样本均值大小事后排序。</li>
        <li>与 Kruskal-Wallis 相比，JT 利用了顺序信息，检验有序趋势更有效。</li>
      </ul>
    `,
    example: {
      title: '三组严格递增数据',
      source: '教材型微例',
      question: String.raw`A 组 \(1,2,3\)；B 组 \(4,5,6\)；C 组 \(7,8,9\)。取 \(\alpha=0.05\)，检验位置是否随组别递增。`,
      answer: String.raw`
        <p>\(U_{AB}=9\)，\(U_{AC}=9\)，\(U_{BC}=9\)，故 \(J=27\)，\(N=9\)，\(\sum n_i^2=27\)。</p>
        $$E(J)=\frac{81-27}{4}=13.5,\qquad Var(J)=\frac{81\cdot21-3\cdot(9\cdot9)}{72}=20.25.$$
        $$Z=\frac{27-13.5}{\sqrt{20.25}}=3.0.$$
        <p>单侧 \(p\approx0.00135&lt;0.05\)，拒绝“各组位置相同”，支持位置递增。</p>
      `
    }
  },
  {
    id: 'friedman',
    no: 16,
    chapter: 4,
    title: 'Friedman 秩方差分析',
    subtitle: 'Friedman Test',
    tags: ['随机区组', '配伍设计', '区组内编秩'],
    keywords: ['Friedman', '随机区组', '配伍组', '区组内编秩', '处理效应'],
    scene: String.raw`
      <p>题干是“<strong>随机区组设计/配伍设计</strong>”：有 \(b\) 个区组、\(k\) 个处理，每个区组内对 \(k\) 个处理各观测一次，比较处理效应是否相同，用 Friedman 检验。</p>
      <ul>
        <li>例如：\(b\) 名受试者，每人都接受 \(k\) 种处理（重复测量设计）。</li>
        <li>核心动作：<strong>在每个区组内部单独编秩</strong>，不是把所有数据混合编秩。</li>
      </ul>
    `,
    principle: String.raw`
      <p>每个区组内的 \(k\) 个观测排序，编秩 \(1,\ldots,k\)。若处理效应相同，每个处理的秩和应接近 \(b(k+1)/2\)；某处理秩和特别大，说明其效应较高。</p>
      $$Q=\frac{12}{bk(k+1)}\sum_{j=1}^{k}R_j^2-3b(k+1).$$
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：\(k\) 个处理效应相同；\(H_1\)：至少有两个处理不同。</li>
        <li>对每个区组内的 \(k\) 个观测从小到大编秩（结取平均秩）。</li>
        <li>求各处理的秩和 \(R_j\)。</li>
        <li>计算 \(Q\)；有结时
        \[
        C=1-\frac{\sum(t^3-t)}{bk(k^2-1)},\qquad Q_c=\frac{Q}{C}.
        \]</li>
        <li>\(df=k-1\)，\(Q>\chi^2_{1-\alpha}(k-1)\) 或 \(p\le\alpha\) 时拒绝 \(H_0\)。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li><strong>区组内编秩</strong>是必考区别；Kruskal-Wallis 是全部混合编秩。</li>
        <li>每个区组必须完整观测 \(k\) 个处理；有缺失时需用专门方法，不能简单删一个观测。</li>
        <li>拒绝后只说明至少两个处理不同；事后比较看教材。</li>
      </ul>
    `,
    example: {
      title: '5 个区组、3 个处理的随机区组',
      source: '教材型补例',
      question: String.raw`5 个区组接受 3 种处理，数据如下。取 \(\alpha=0.05\)，检验三种处理效应是否相同。`,
      answer: String.raw`
        <p>数据（行=区组，列=处理）：</p>
        \[
        \begin{pmatrix}
        10&12&15\\
        9&16&14\\
        11&8&13\\
        7&10&12\\
        10&14&9
        \end{pmatrix}.
        \]
        <p>区组内编秩：</p>
        \[
        \begin{pmatrix}
        1&2&3\\1&3&2\\2&1&3\\1&2&3\\2&3&1
        \end{pmatrix}.
        \]
        <p>秩和 \(R=(7,11,12)\)，\(b=5,k=3\)。</p>
        $$Q=\frac{12}{5\cdot3\cdot4}(7^2+11^2+12^2)-3\cdot5\cdot4=2.8.$$
        <p>\(df=2\)，\(\chi^2_{0.95}(2)=5.991\)。\(2.8&lt;5.991\)（\(p\approx0.2466\)），不能拒绝三种处理效应相同。</p>
      `
    }
  },
  {
    id: 'cochran',
    no: 17,
    chapter: 4,
    title: 'Cochran Q 检验',
    subtitle: 'Cochran Q Test',
    tags: ['二分类', '随机区组', '多处理'],
    keywords: ['Cochran', 'Q检验', '0-1', '二分类', '随机区组', '多个处理'],
    scene: String.raw`
      <p>题干是“<strong>随机区组 + 0/1 二分类响应</strong>”：同一批区组接受 \(k\ge3\) 个处理，每个处理的结果只有 0/1，比较各处理成功率是否相同，用 Cochran Q 检验。</p>
      <ul>
        <li>例如：12 位客户分别由 3 位推销员推销，满意记 1、不满意记 0。</li>
        <li>它是 Friedman 检验在二分类数据上的对应方法。</li>
      </ul>
    `,
    principle: String.raw`
      <p>把每个处理的总成功数记为 \(c_j\)，每个区组的总成功数记为 \(r_i\)。若各处理成功率相同，处理间成功数不应差异过大。统计量同时调整了区组效应。</p>
      $$Q=\frac{(k-1)\left[\sum_{j=1}^{k}c_j^2-\frac{(\sum_j c_j)^2}{k}\right]}
      {\sum_{i=1}^{b}r_i-\frac{\sum_{i=1}^{b}r_i^2}{k}}.$$
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：\(k\) 个处理效应相同；\(H_1\)：至少不同。</li>
        <li>整理 \(k\times b\) 的 0/1 表；计算各处理总和 \(c_j\)、各区组总和 \(r_i\)。</li>
        <li>代入 \(Q\) 公式。</li>
        <li>\(df=k-1\)，大样本下 \(Q\) 近似 \(\chi^2(k-1)\)；小样本可查 Cochran Q 表。</li>
        <li>\(Q>\chi^2_{1-\alpha}(k-1)\) 或 \(p\le\alpha\) 时拒绝 \(H_0\)。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>响应必须是 0/1，且是随机区组设计；若数据是连续值，用 Friedman。</li>
        <li>公式分母是区组总和的调整项，别和 Kruskal-Wallis 的公式混。</li>
        <li>某处理或某区组全为 0/1 时仍可计算，但解释要注意。</li>
      </ul>
    `,
    example: {
      title: '三位推销员的推销效果',
      source: '习题 4.8',
      question: String.raw`12 位客户分别接受甲、乙、丙三位推销员推销，满意记 1，否则记 0。检验三位推销员的推销效果是否相同（\(\alpha=0.05\)）。`,
      answer: String.raw`
        <p>各行总和为 \(c=(9,3,5)\)，\(\sum c_j=17\)；各列总和为 \(r=(2,2,2,2,1,2,0,2,1,1,1,1)\)，\(\sum r_i=17\)。</p>
        $$Q=\frac{(3-1)\left[(9^2+3^2+5^2)-\frac{17^2}{3}\right]}
        {17-\frac{2^2+2^2+\cdots+1^2}{3}}
        =5.0909.$$
        <p>\(df=2\)，\(\chi^2_{0.95}(2)=5.991\)。\(Q=5.0909&lt;5.991\)（\(p\approx0.0784\)），不能拒绝原假设，认为三位推销员的推销效果不存在显著差异。</p>
      `
    }
  },
  {
    id: 'contingency',
    no: 18,
    chapter: 5,
    title: 'r×s 列联表独立性检验',
    subtitle: 'Chi-square Test of Independence',
    tags: ['分类数据', '列联表', '独立性'],
    keywords: ['列联表', '独立性检验', '两个分类变量', '卡方独立性', 'r×s'],
    scene: String.raw`
      <p>题干有<strong>两个分类变量</strong>，问它们“是否独立/是否有关联”，并给出 \(r\times s\) 列联表时，用卡方独立性检验。</p>
      <ul>
        <li>例如：性别（男/女）与是否购买（是/否）；地区（3 类）与品牌偏好（3 类）。</li>
        <li>若只有一个分类变量、检验是否符合某个比例，用拟合优度，不是独立性检验。</li>
      </ul>
    `,
    principle: String.raw`
      <p>在“两个变量独立”的原假设下，每个格子的期望频数由行合计与列合计决定：</p>
      $$E_{ij}=\frac{R_iC_j}{n}.$$
      <p>比较观测频数 \(O_{ij}\) 与 \(E_{ij}\) 的差距，差距过大则拒绝独立性。</p>
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：两个分类变量独立；\(H_1\)：不独立。</li>
        <li>计算行合计 \(R_i\)、列合计 \(C_j\)、总合计 \(n\)，及 \(E_{ij}=R_iC_j/n\)。</li>
        <li>\[
        \chi^2=\sum_{i=1}^{r}\sum_{j=1}^{s}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}.
        \]</li>
        <li>\(df=(r-1)(s-1)\)。</li>
        <li>\(\chi^2>\chi^2_{1-\alpha}(df)\) 或 \(p\le\alpha\) 时拒绝独立性。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>期望频数小于 5 的格子不能太多；常用准则是所有 \(E_{ij}\ge5\)，否则合并类别或用 Fisher。</li>
        <li>\(2\times2\) 表可考虑 Yates 连续性校正；是否校正按教材/题目要求。</li>
        <li>独立性检验与齐性检验公式相同，<strong>区别在抽样设计与假设解释</strong>。</li>
        <li>拒绝独立不等于证明因果。</li>
      </ul>
    `,
    example: {
      title: '一个总体中的两个分类变量',
      source: '教材型微例',
      question: String.raw`在一个总体中随机抽取 130 人，同时记录分类变量 X（A/B 两类）与偏好 Y（1/2/3 三类），频数为：A 行 \(20,30,10\)；B 行 \(30,20,20\)。取 \(\alpha=0.05\)，检验 X 与 Y 是否独立。`,
      answer: String.raw`
        <p>总样本 \(n=130\)，行合计 \(60,70\)，列合计 \(50,50,30\)。期望频数为 \(23.077,23.077,13.846\) 与 \(26.923,26.923,16.154\)。</p>
        $$\chi^2\approx6.603,\qquad df=(2-1)(3-1)=2.$$
        <p>\(\chi^2_{0.95}(2)=5.991\)，\(6.603>5.991\)（\(p\approx0.0368&lt;0.05\)），拒绝“X 与 Y 独立”。</p>
      `
    }
  },
  {
    id: 'homogeneity',
    no: 19,
    chapter: 5,
    title: '卡方齐性检验',
    subtitle: 'Chi-square Homogeneity Test',
    tags: ['分类数据', '多个总体', '分布相同'],
    keywords: ['齐性检验', '同质性', '多个总体', '分布相同', '列联表'],
    scene: String.raw`
      <p>题干是“<strong>多个总体</strong>，每个总体按同一个分类变量计数”，问“各总体分布是否相同”，用卡方齐性检验。</p>
      <ul>
        <li>例如：三个地区（三个总体）对同一品牌（一个分类变量）的偏好分布是否相同。</li>
        <li>公式与独立性检验完全一样，但抽样设计和假设不同。</li>
      </ul>
    `,
    principle: String.raw`
      <p>若各总体分布相同，各行的条件分布应接近。期望频数仍为 \(R_iC_j/n\)，统计量仍是各格 \((O_{ij}-E_{ij})^2/E_{ij}\) 的总和。</p>
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：各总体分布相同；\(H_1\)：不全相同。</li>
        <li>整理“总体 × 类别”的列联表，计算行合计、列合计和期望频数。</li>
        <li>计算 \(\chi^2\)，\(df=(r-1)(s-1)\)。</li>
        <li>\(p\le\alpha\) 时拒绝各总体分布相同。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li><strong>独立性</strong>：一个总体，检验两个变量是否独立；<strong>齐性</strong>：多个总体，检验一个分类变量在各总体中的分布是否相同。</li>
        <li>公式相同、自由度相同，答题时一定要把抽样结构和假设解释写对。</li>
        <li>仍要注意期望频数不小于 5 的准则。</li>
      </ul>
    `,
    example: {
      title: '两个地区的品牌偏好分布相同吗？',
      source: '教材型微例',
      question: String.raw`从两个地区各随机抽取一批人，记录同一品牌偏好（1/2/3 类）。地区 A 频数 \(20,30,10\)，地区 B 频数 \(30,20,20\)。取 \(\alpha=0.05\)，检验两地区偏好分布是否相同。`,
      answer: String.raw`
        <p>这是“两个总体、一个分类变量”的齐性检验。总样本 \(n=130\)，期望频数为 \(23.077,23.077,13.846\) 与 \(26.923,26.923,16.154\)。</p>
        $$\chi^2\approx6.603,\qquad df=(2-1)(3-1)=2.$$
        <p>\(\chi^2_{0.95}(2)=5.991\)，\(6.603>5.991\)（\(p\approx0.0368&lt;0.05\)），拒绝“两地区偏好分布相同”。注意：同一张表若来自“一个总体中的两个分类变量”，就应解释为独立性检验；假设写法不同，公式和自由度相同。</p>
      `
    }
  },
  {
    id: 'fisher',
    no: 20,
    chapter: 5,
    title: 'Fisher 精确检验',
    subtitle: 'Fisher Exact Test',
    tags: ['2×2 表', '小样本', '精确概率'],
    keywords: ['Fisher精确', '小样本', '期望频数小于5', '2×2', '四格表'],
    scene: String.raw`
      <p>题干是“<strong>2×2 列联表</strong>，样本较小/期望频数小于 5，卡方近似不可靠”时，用 Fisher 精确检验。</p>
      <ul>
        <li>尤其是一次实验只有几个观测、某些格子为 0 的四格表。</li>
        <li>常见于医学小样本、稀有事件、2×2 表的精确独立性/齐性检验。</li>
      </ul>
    `,
    principle: String.raw`
      <p>固定行合计、列合计，在原假设下每个格子的计数服从超几何分布。把当前表以及“更极端”的表的概率相加，得到精确 \(p\) 值。</p>
      $$P(a)=\frac{\binom{a+b}{a}\binom{c+d}{c}}{\binom{n}{a+c}}.$$
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：两类变量独立/两组分布相同；\(H_1\)：不独立/不同。</li>
        <li>写出 2×2 表，确认行、列合计。</li>
        <li>固定边缘合计，枚举所有可能的表，按超几何公式算概率。</li>
        <li>把“与当前表同样极端或更极端”的概率相加。双侧检验的“极端”定义按软件/教材约定（常用概率不超过当前表概率的表求和）。</li>
        <li>\(p\le\alpha\) 时拒绝原假设。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>精确检验不依赖大样本卡方近似，但计算量大；软件可直接给结果。</li>
        <li>双侧 \(p\) 值的求和规则各家略有差异，考试按课件；单侧要事先设定方向。</li>
        <li>Fisher 检验考察的是关联/分布差异，不是“两组均值差异”。</li>
      </ul>
    `,
    example: {
      title: '小样本四格表',
      source: '教材型微例',
      question: String.raw`两种处理的成功/失败频数如下。取 \(\alpha=0.05\)，用 Fisher 精确检验判断成功率是否相同。`,
      answer: String.raw`
        <p>表为</p>
        $$\begin{pmatrix}8&2\\2&8\end{pmatrix}.$$
        <p>边缘合计均为 10。当前表的概率为</p>
        $$P=\frac{\binom{10}{8}\binom{10}{2}}{\binom{20}{10}}\approx0.01096.$$
        <p>更极端的表为 \((9,1;1,9)\) 与 \((10,0;0,10)\)，对应概率约 \(0.000541\) 与 \(0.0000054\)。双侧精确</p>
        $$p\approx2(0.01096+0.000541+0.0000054)\approx0.0230&lt;0.05.$$
        <p>故拒绝“成功率相同”。R 可用 <code>fisher.test(matrix(c(8,2,2,8), nrow=2))</code>。</p>
      `
    }
  },
  {
    id: 'ridit',
    no: 21,
    chapter: 5,
    title: 'Ridit 检验',
    subtitle: 'Ridit Analysis',
    tags: ['等级资料', '有序分类', '多组比较'],
    keywords: ['Ridit', '等级资料', '参照组', '有序分类', '平均Ridit'],
    scene: String.raw`
      <p>题干是“<strong>有序分类/等级资料</strong>”（如疗效：无效、好转、显效、控制），比较多组分布/强弱，用 Ridit 检验。</p>
      <ul>
        <li>参照组可以是样本量最大的一组、传统对照组，或几组合并后的分布。</li>
        <li>若等级从优到劣排列，平均 Ridit 越小，疗效越好；若从劣到优，方向相反。</li>
      </ul>
    `,
    principle: String.raw`
      <p>按参照组的类别结构给每个等级赋一个 Ridit 得分：</p>
      $$R_j=\frac{\frac12 O_{\cdot j}+\sum_{k&lt;j}O_{\cdot k}}{O_{\cdot\cdot}},$$
      <p>它相当于该等级在参照分布中的“平均累计位置”，取值在 0 到 1 之间。再把各组的频数加权平均，得到平均 Ridit \(\bar R_i\)。原假设下各组平均 Ridit 应接近 \(0.5\)。</p>
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：各组之间没有强弱顺序/分布相同；\(H_1\)：至少一组不同。</li>
        <li>选参照组，计算各等级的累计频数与 Ridit 得分 \(R_j\)。</li>
        <li>计算各比较组的平均 Ridit
        \[
        \bar R_i=\frac{\sum_j O_{ij}R_j}{O_{i\cdot}}.
        \]</li>
        <li>大样本下用
        \[
        W=12\sum_{i=1}^{k}O_{i\cdot}(\bar R_i-0.5)^2
        \]
        近似服从 \(\chi^2(k-1)\)（有结/小样本时按课件使用 \(T\) 校正）。</li>
        <li>\(W\) 过大或过小、或 \(p\le\alpha\) 时拒绝原假设。若要判断具体哪组更好，看平均 Ridit 与置信区间/事后比较。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>Ridit 是<strong>有序分类</strong>资料的检验，不能把无序分类硬套。</li>
        <li>参照组选择会改变数值解释，但不改变“组间比较”的实质；报告时写清参照组。</li>
        <li>不能只凭平均 Ridit 大小下结论，必须配合检验/置信区间。</li>
        <li>大样本公式中 \(W\) 近似 \(\chi^2(k-1)\)，不要误用成 \(k\)。</li>
      </ul>
    `,
    example: {
      title: '两组疗效的 Ridit 描述',
      source: '教材型微例',
      question: String.raw`参照组三个等级（无效、好转、显效）频数为 20,30,50；比较组频数为 10,20,20。计算 Ridit 得分与平均 Ridit。`,
      answer: String.raw`
        <p>参照组 \(O_{\cdot\cdot}=100\)：</p>
        $$R_1=\frac{0+10}{100}=0.10,\quad
        R_2=\frac{20+15}{100}=0.35,\quad
        R_3=\frac{50+25}{100}=0.75.$$
        <p>比较组 \(n=50\)，平均 Ridit</p>
        $$\bar R=\frac{10(0.10)+20(0.35)+20(0.75)}{50}=0.46.$$
        <p>参照组平均 Ridit 为 0.50，比较组 0.46；需再按 \(W=12\sum n_i(\bar R_i-0.5)^2\) 做检验，不能仅凭 0.46 下结论。</p>
      `
    }
  },
  {
    id: 'spearman',
    no: 22,
    chapter: 6,
    title: 'Spearman 秩相关系数',
    subtitle: 'Spearman Rank Correlation',
    tags: ['秩相关', '单调关系', '两个变量'],
    keywords: ['Spearman', '秩相关', '单调', '相关系数', 'rs'],
    scene: String.raw`
      <p>题干给两个变量，问“是否<strong>单调相关</strong>”“相关强弱”，不要求正态、原始数据可以排序时，用 Spearman 秩相关。</p>
      <ul>
        <li>适合有序数据、存在异常值或明显偏态的数据。</li>
        <li>它衡量单调关系，不是线性关系；非线性但单调的关系也可能有高 \(r_s\)。</li>
      </ul>
    `,
    principle: String.raw`
      <p>对两个变量分别编秩，计算两组秩的 Pearson 相关系数。若没有结，等价于</p>
      $$r_s=1-\frac{6\sum d_i^2}{n(n^2-1)},$$
      <p>其中 \(d_i\) 是两变量秩之差。</p>
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：两变量无单调相关；\(H_1\)：存在单调相关（或按题意方向）。</li>
        <li>分别对 \(X,Y\) 编秩，结取平均秩。</li>
        <li>计算 \(d_i=R(X_i)-R(Y_i)\)，无结用 \(r_s=1-\frac{6\sum d_i^2}{n(n^2-1)}\)；有结用秩的 Pearson 相关。</li>
        <li>检验：\(t=r_s\sqrt{\frac{n-2}{1-r_s^2}}\sim t(n-2)\)；或查 Spearman 临界表。</li>
        <li>\(p\le\alpha\) 或 \(|r_s|\) 超过临界值时拒绝“无相关”。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>“无单调相关”不等于“完全独立”；相关也不等于因果。</li>
        <li>有结时必须用秩的 Pearson 公式，不能直接套 \(1-6\sum d^2/[...]\)。</li>
        <li>对异常值稳健，是相对 Pearson 相关的优势。</li>
      </ul>
    `,
    example: {
      title: '8 对数据的单调相关',
      source: '教材型微例',
      question: String.raw`\(x=1,2,\ldots,8\)，\(y=2,3,5,4,7,8,6,9\)。取 \(\alpha=0.05\)，检验是否存在单调相关。`,
      answer: String.raw`
        <p>\(x\) 的秩为 \(1,\ldots,8\)，\(y\) 的秩为 \(1,2,4,3,6,7,5,8\)，故</p>
        $$d=(0,0,-1,1,-1,-1,2,0),\qquad \sum d_i^2=8.$$
        $$r_s=1-\frac{6\cdot8}{8(64-1)}=1-\frac{48}{504}\approx0.9048.$$
        $$t=0.9048\sqrt{\frac{8-2}{1-0.9048^2}}\approx5.203.$$
        <p>\(t_{0.975}(6)=2.447\)，\(5.203>2.447\)（\(p&lt;0.01\)），拒绝“无单调相关”。</p>
      `
    }
  },
  {
    id: 'kendall',
    no: 23,
    chapter: 6,
    title: 'Kendall τ 相关检验',
    subtitle: 'Kendall Rank Correlation',
    tags: ['秩相关', '一致对', '有序变量'],
    keywords: ['Kendall', 'tau', '一致对', '不一致对', '协同变化'],
    scene: String.raw`
      <p>题干给两个有序变量，问“协同变化/一致性/相关”，或强调<strong>一致对与不一致对</strong>时，用 Kendall \(\tau\) 相关检验。</p>
      <ul>
        <li>适合小样本、有结的有序数据；解释比 Spearman 更直观。</li>
        <li>\(\tau\in[-1,1]\)：接近 1 表示强正协同，接近 -1 表示强负协同。</li>
      </ul>
    `,
    principle: String.raw`
      <p>枚举所有样本对，判断两变量是否同向变化：同向为一致对 \(P\)，反向为不一致对 \(Q\)。无结时</p>
      $$\tau=\frac{P-Q}{P+Q}=\frac{P-Q}{\binom n2}.$$
    `,
    steps: String.raw`
      <ol>
        <li>建立假设：\(H_0\)：两变量无相关；\(H_1\)：有相关（或按题意单侧）。</li>
        <li>枚举 \(\binom n2\) 对，统计 \(P\)、\(Q\)；有结时按课件使用 \(\tau_b\) 等修正公式。</li>
        <li>计算 \(\tau\)。</li>
        <li>大样本、无结时
        \[
        Var(\tau)=\frac{2(2n+5)}{9n(n-1)},\qquad
        Z=\frac{\tau}{\sqrt{Var(\tau)}}.
        \]</li>
        <li>小样本查 Kendall 表；\(p\le\alpha\) 或 \(|Z|>z_{1-\alpha/2}\) 时拒绝无相关。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>有结时不能直接用 \(\tau=(P-Q)/\binom n2\)，需用 \(\tau_b\) 或软件。</li>
        <li>Kendall 与 Spearman 都衡量单调相关，但数值和解释不同；不要混写。</li>
        <li>\(n\) 很小时枚举对数少，查表更可靠。</li>
      </ul>
    `,
    example: {
      title: '同一组数据的 Kendall τ',
      source: '教材型微例',
      question: String.raw`沿用 \(x=1,\ldots,8\)，\(y=2,3,5,4,7,8,6,9\)。计算 Kendall \(\tau\) 并检验。`,
      answer: String.raw`
        <p>无结，共 \(\binom82=28\) 对。统计得一致对 \(P=25\)，不一致对 \(Q=3\)。</p>
        $$\tau=\frac{25-3}{28}=\frac{22}{28}\approx0.7857.$$
        $$Z=\frac{0.7857}{\sqrt{2(21)/(9\cdot8\cdot7)}}\approx2.722.$$
        <p>双侧 \(p\approx0.0065&lt;0.05\)，拒绝无相关。与 Spearman \(r_s\approx0.9048\) 结论方向一致。</p>
      `
    }
  },
  {
    id: 'kde',
    no: 24,
    chapter: 7,
    title: '核密度估计',
    subtitle: 'Kernel Density Estimation',
    tags: ['密度估计', '窗宽', '核函数'],
    keywords: ['核密度', 'KDE', '窗宽', '带宽', '密度估计'],
    scene: String.raw`
      <p>题干要求“估计总体密度/画密度曲线”，或问“核函数、窗宽怎么选”，用核密度估计。</p>
      <ul>
        <li>连续数据的非参数密度估计；不预设正态等具体分布。</li>
        <li>与直方图相比，核密度曲线更平滑，但需要选择窗宽 \(h\)。</li>
      </ul>
    `,
    principle: String.raw`
      <p>在每个观测点放一个核函数，按距离加权平均：</p>
      $$\hat f_h(x)=\frac{1}{nh}\sum_{i=1}^{n}K\left(\frac{x-X_i}{h}\right).$$
      <p>常用高斯核 \(K(u)=\frac1{\sqrt{2\pi}}e^{-u^2/2}\)。窗宽 \(h\) 控制平滑程度。</p>
    `,
    steps: String.raw`
      <ol>
        <li>选核函数 \(K\)（高斯核最常见）与窗宽 \(h\)。</li>
        <li>对每个 \(x\)，计算各观测的核加权和，得到 \(\hat f_h(x)\)。</li>
        <li>检验/可视化：画密度曲线；可与直方图叠加。</li>
        <li>窗宽选择：经验法则、交叉验证等；报告所选 \(h\) 与核函数。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li><strong>\(h\) 太大</strong>：过度光滑，掩盖多峰/细节；<strong>\(h\) 太小</strong>：欠光滑，曲线抖动大、方差大。</li>
        <li>核函数选择通常不如窗宽重要；高斯核、Epanechnikov 核都常用。</li>
        <li>密度估计不是假设检验，不能直接给“是否服从正态”的结论。</li>
      </ul>
    `,
    example: {
      title: 'R 中的核密度估计',
      source: '课件 3.1 图形代码',
      question: String.raw`用 R 对一组数据画核密度曲线，并比较窗宽 1.5 与 2 的平滑程度。`,
      answer: String.raw`
        <p>R 代码：</p>
        <pre class="code-block"><code>A &lt;- c(10,8,12,16,5,9,7,11,6)
plot(density(A, kernel="gaussian", bw=1.5), col="orange", lwd=3)
lines(density(A, kernel="gaussian", bw=2), col="DarkTurquoise", lwd=3, lty=3)</code></pre>
        <p>两条曲线分别对应 \(h=1.5\) 与 \(h=2\)。窗宽越大曲线越平滑；但太平滑可能抹掉局部的双峰结构。实际分析要同时看 \(h\) 与数据尺度，并报告带宽。</p>
      `
    }
  },
  {
    id: 'kernel-reg',
    no: 25,
    chapter: 8,
    title: '核回归与局部多项式',
    subtitle: 'Kernel Regression & Local Polynomial',
    tags: ['非参数回归', '核函数', '窗宽'],
    keywords: ['核回归', 'Nadaraya-Watson', '局部多项式', '非参数回归', '窗宽'],
    scene: String.raw`
      <p>题干要求“不预设线性/多项式函数形式，用数据拟合曲线”，或明确出现“核回归/局部多项式回归”，用非参数回归。</p>
      <ul>
        <li>探索 \(Y\) 与 \(X\) 的非线性关系，避免线性设定错误。</li>
        <li>核回归在边界处偏差较大时，局部多项式回归可作为改进。</li>
      </ul>
    `,
    principle: String.raw`
      <p>Nadaraya-Watson 核回归估计：</p>
      $$\hat m_h(x)=\frac{\sum_{i=1}^{n}K\left(\frac{x-X_i}{h}\right)Y_i}
      {\sum_{i=1}^{n}K\left(\frac{x-X_i}{h}\right)}.$$
      <p>它是对邻近观测的加权平均，权重随距离增大而减小。局部多项式回归则在每个 \(x\) 附近拟合一个低阶多项式。</p>
    `,
    steps: String.raw`
      <ol>
        <li>选核函数 \(K\) 与窗宽 \(h\)。</li>
        <li>对每个目标点 \(x\)，计算邻近观测的核权重并加权平均（或做局部多项式加权最小二乘）。</li>
        <li>改变 \(h\) 观察拟合曲线：\(h\) 过小会过拟合、波动大；\(h\) 过大会欠拟合、偏差大。</li>
        <li>用交叉验证等方法选 \(h\)，并报告核函数与窗宽。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>非参数回归不预设函数形式，但并非“没有模型”，窗宽/核函数就是关键选择。</li>
        <li>高维时样本稀疏，非参数回归受“维数灾难”影响。</li>
        <li>与参数线性回归比较：灵活性更高、解释性更弱、外推能力更差。</li>
      </ul>
    `,
    example: {
      title: '一句话答题模板',
      source: '简答速记',
      question: String.raw`为什么非参数回归更灵活，但解释和外推更困难？`,
      answer: String.raw`
        <p>非参数回归不限定 \(m(x)\) 是线性还是某个多项式，而是让数据通过核权重决定局部形状，因此能捕捉非线性、多峰等结构，灵活性高。代价是：估计依赖窗宽选择，边界和外推区域缺少数据，拟合不稳定；模型不再只有几个回归系数，解释性下降。考试作答时把“灵活性/偏差-方差权衡/外推风险”三点写全。</p>
      `
    }
  }
];

const CALC_BANK = [
  {
    id: 'sign-2.4',
    title: '两场联赛进球数：符号检验',
    summary: '配对差值 n=10，正号 7 个、负号 3 个，检验两场联赛进球数是否有差异。',
    source: '习题 2.4（1）',
    type: 'short',
    methodIds: ['sign'],
    level: '基础',
    question: String.raw`配对比较两场联赛的进球数。剔除差值为 0 的观测后，有效差值 \(n=10\)，其中正号 7 个、负号 3 个。取 \(\alpha=0.05\)，判断两场联赛进球数是否存在显著差异。`,
    solution: String.raw`
      <p>\(H_0\)：两场联赛进球数无差异；\(H_1\)：存在差异。</p>
      <p>\(S_+=7,S_-=3\)，取 \(S=3\)。精确双侧概率</p>
      $$p=2\sum_{k=0}^{3}\binom{10}{k}0.5^{10}=0.34375>0.05.$$
      <p>正态近似 \(Z=(7-5+0.5)/\sqrt{10/4}=1.581&lt;1.96\)。不能拒绝 \(H_0\)，两场联赛进球数不存在显著差异。</p>
    `,
    result: String.raw`\(p=0.34375\)，不拒绝 \(H_0\)。`
  },
  {
    id: 'wilcoxon-2.4',
    title: '两赛季进球数：Wilcoxon 符号秩',
    summary: '两赛季 10 支球队的进球数差值，检验两赛季是否有显著差异。',
    source: '习题 2.4（2）',
    type: 'short',
    methodIds: ['wilcoxon-signed'],
    level: '基础',
    question: String.raw`两赛季各取 10 支球队，差值依次为 \(10,-5,45,48,64,60,125,-7,-56,53\)。取 \(\alpha=0.05\)，检验两赛季进球数是否有显著差异。`,
    solution: String.raw`
      <p>差值无零，绝对值排序为 \(5,7,10,45,48,53,56,60,64,125\)。正差值 \(10,45,48,53,60,64,125\) 的秩为 \(3,4,5,6,8,9,10\)，故</p>
      $$T_+=45,\qquad T_-=1+2+7=10,\qquad T=\min(T_+,T_-)=10.$$
      <p>精确双侧 \(p=2P(T\le10\mid n=10)\approx0.08398>0.05\)，不能拒绝 \(H_0\)。</p>
    `,
    result: String.raw`\(T=10\)，\(p\approx0.084\)，不拒绝 \(H_0\)。`
  },
  {
    id: 'runs-2.6',
    title: '装瓶容量：随机游程检验',
    summary: '20 瓶消毒液容量，以 500 ml 为界，检验装多装少是否随机。',
    source: '习题 2.6',
    type: 'short',
    methodIds: ['runs'],
    level: '基础',
    question: String.raw`20 瓶消毒液容量中，以 500 ml 为界得到符号序列：\(++++---+++++---+++++\)。取 \(\alpha=0.05\)，检验装多装少是否随机。`,
    solution: String.raw`
      <p>符号序列有 \(n_1=14\) 个“+”、\(n_0=6\) 个“−”，游程数 \(R=5\)。查表 \(r_L=5\)，\(R\le r_L\)，拒绝随机性。</p>
      <p>正态近似：\(E(R)=9.4\)，\(Var(R)\approx3.2716\)，\(Z=(5-9.4)/1.809\approx-2.432&lt;-1.96\)。精确 \(p\approx0.0346&lt;0.05\)。结论：不随机。</p>
    `,
    result: String.raw`\(R=5\)，\(p\approx0.0346\)，拒绝随机性。`
  },
  {
    id: 'gof-2.15',
    title: '抑郁症发病季节：卡方拟合优度',
    summary: '四季抑郁症新增确诊人数，检验发病率是否与季节有关。',
    source: '习题 2.15（第 2 版 2.14）',
    type: 'short',
    methodIds: ['chi-gof'],
    level: '基础',
    question: String.raw`抑郁症首次确诊人数：春 495、夏 503、秋 491、冬 581，合计 2070。取 \(\alpha=0.05\)，检验发病率是否与季节有关。`,
    solution: String.raw`
      <p>若无关，四季均匀，\(E_i=2070/4=517.5\)。</p>
      $$\chi^2=\sum\frac{(O_i-517.5)^2}{517.5}\approx10.533.$$
      <p>\(df=3\)，\(\chi^2_{0.95}(3)=7.815\)。\(10.533>7.815\)，\(p\approx0.0145&lt;0.05\)，拒绝“与季节无关”，认为发病率与季节有关。</p>
    `,
    result: String.raw`\(\chi^2=10.533\)，\(df=3\)，拒绝“与季节无关”。`
  },
  {
    id: 'fisher-2x2',
    title: '小样本四格表：Fisher 精确检验',
    summary: '小样本四格表，检验两种处理成功率是否相同。',
    source: '教材型微例',
    type: 'short',
    methodIds: ['fisher'],
    level: '提高',
    question: String.raw`两种处理的成功/失败表为 \(\begin{pmatrix}8&2\\2&8\end{pmatrix}\)。取 \(\alpha=0.05\)，判断成功率是否相同。`,
    solution: String.raw`
      <p>固定边缘合计 10，当前表概率 \(P_0=\binom{10}{8}\binom{10}{2}/\binom{20}{10}\approx0.01096\)。更极端表为 \((9,1;1,9)\) 与 \((10,0;0,10)\)。</p>
      $$p\approx2(0.01096+0.000541+0.0000054)\approx0.0230.$$
      <p>\(p&lt;0.05\)，拒绝成功率相同。</p>
    `,
    result: String.raw`Fisher 双侧 \(p\approx0.0230\)，拒绝成功率相同。`
  },
  {
    id: 'spearman-mono',
    title: '8 对数据：Spearman 秩相关',
    summary: '8 对数据，检验是否存在单调相关。',
    source: '教材型微例',
    type: 'short',
    methodIds: ['spearman'],
    level: '基础',
    question: String.raw`\(x=1,\ldots,8\)，\(y=2,3,5,4,7,8,6,9\)。取 \(\alpha=0.05\)，检验是否存在单调相关。`,
    solution: String.raw`
      <p>\(y\) 的秩为 \(1,2,4,3,6,7,5,8\)，\(d=(0,0,-1,1,-1,-1,2,0)\)，\(\sum d^2=8\)。</p>
      $$r_s=1-\frac{6\cdot8}{8(64-1)}\approx0.9048.$$
      <p>\(t=r_s\sqrt{6/(1-r_s^2)}\approx5.203>t_{0.975}(6)=2.447\)，拒绝无单调相关。</p>
    `,
    result: String.raw`\(r_s\approx0.9048\)，\(t\approx5.203\)，拒绝无单调相关。`
  },
  {
    id: 'bm-median',
    title: '两组评分：Brown-Mood 中位数检验',
    summary: '两组各 5 个观测，用 Brown-Mood 检验中位数是否相同。',
    source: '教材型微例',
    type: 'short',
    methodIds: ['brown-mood'],
    level: '基础',
    question: String.raw`A 组 \(1,2,3,4,8\)；B 组 \(5,6,7,9,10\)。取 \(\alpha=0.05\)，用 Brown-Mood 检验两组中位数是否相同。`,
    solution: String.raw`
      <p>合并中位数 \(M=5.5\)。按“大于/不大于”得到表 \(\begin{pmatrix}4&1\\1&4\end{pmatrix}\)。</p>
      <p>卡方（未校正）\(=3.6\)，\(df=1\)，\(p\approx0.058\)；Fisher 精确双侧 \(p\approx0.206\)。均不能拒绝两组中位数相同。</p>
    `,
    result: String.raw`Fisher \(p\approx0.206\)；卡方 \(p\approx0.058\)，不拒绝 \(H_0\)。`
  },
  {
    id: 'cont-2x3',
    title: '两组品牌偏好：卡方检验',
    summary: '两组三类偏好频数，检验两个分类变量是否独立 / 两组分布是否相同。',
    source: '教材型微例',
    type: 'short',
    methodIds: ['contingency', 'homogeneity'],
    level: '基础',
    question: String.raw`A 组偏好频数 \(20,30,10\)，B 组 \(30,20,20\)。取 \(\alpha=0.05\)，检验两组偏好分布是否相同。`,
    solution: String.raw`
      <p>\(n=130\)，期望频数为 \(23.077,23.077,13.846\) 与 \(26.923,26.923,16.154\)。</p>
      $$\chi^2\approx6.603,\qquad df=2.$$
      <p>\(6.603>5.991\)，\(p\approx0.0368&lt;0.05\)，拒绝“两组分布相同”（若按变量独立性解释，则拒绝独立）。</p>
    `,
    result: String.raw`\(\chi^2=6.603\)，\(df=2\)，拒绝两组分布相同。`
  },
  {
    id: 'wmw-3.1',
    title: '使用毒品是否增强攻击性？',
    summary: '安慰剂组与毒品组的攻击性得分，检验 B 组是否更强。',
    source: '习题 3.1',
    type: 'long',
    methodIds: ['wmw'],
    level: '提高',
    question: String.raw`A 组使用安慰剂，得分 \(10,8,12,16,5,9,7,11,6\)；B 组使用毒品，得分 \(12,15,20,18,13,14,9,16\)。取 \(\alpha=0.05\)，检验 B 组攻击性是否更强。`,
    solution: String.raw`
      <p>\(m=9,n=8\)。混合编秩后 \(W_A=54.5\)，\(W_B=98.5\)。</p>
      $$W=W_A-\frac{9\cdot10}{2}=9.5.$$
      <p>结出现在 9、12、16，每个结 \(t=2\)，\(\sum(t^3-t)=18\)。</p>
      $$Var(W)=\frac{9\cdot8\cdot18}{12}-\frac{9\cdot8\cdot18}{12\cdot17\cdot16}\approx107.603,$$
      $$Z=\frac{9.5-36}{\sqrt{107.603}}\approx-2.555&lt;-1.645.$$
      <p>拒绝 \(H_0\)，B 组攻击性更强；软件精确单侧 \(p\approx0.006097\)。</p>
    `,
    result: String.raw`\(W=9.5\)，\(Z\approx-2.555\)，拒绝 \(H_0\)，B 组更强。`
  },
  {
    id: 'cochran-4.8',
    title: '三位推销员的推销效果：Cochran Q',
    summary: '12 位客户 × 3 位推销员，满意记 1/0，检验推销效果是否相同。',
    source: '习题 4.8',
    type: 'long',
    methodIds: ['cochran'],
    level: '提高',
    question: String.raw`12 位客户分别接受甲、乙、丙三位推销员推销，满意记 1，否则记 0。检验三位推销员的推销效果是否相同（\(\alpha=0.05\)）。`,
    solution: String.raw`
      <p>甲、乙、丙总和 \(c=(9,3,5)\)，\(\sum c=17\)；客户总和 \(r=(2,2,2,2,1,2,0,2,1,1,1,1)\)，\(\sum r=17\)。</p>
      $$Q=\frac{2\left[(9^2+3^2+5^2)-\frac{17^2}{3}\right]}
      {17-\frac{2^2+2^2+\cdots+1^2}{3}}=5.0909.$$
      <p>\(df=2\)，\(\chi^2_{0.95}(2)=5.991\)。\(5.0909&lt;5.991\)（\(p\approx0.0784\)），不拒绝原假设。</p>
    `,
    result: String.raw`\(Q=5.0909&lt;5.991\)，不能拒绝三位推销员效果相同。`
  },
  {
    id: 'score-ci',
    title: '16 名体测成绩：中位数的三种置信区间',
    summary: '16 名学生体测成绩，分别用顺序统计量、Walsh、Bootstrap 求中位数 95% 置信区间。',
    source: '第六周（1）—（3）',
    type: 'long',
    methodIds: ['ci-order', 'ci-walsh', 'ci-bootstrap'],
    level: '提高',
    question: String.raw`16 名学生的成绩为 82, 53, 70, 73, 103, 71, 69, 80, 54, 38, 87, 91, 62, 75, 65, 77。分别用顺序统计量、Walsh 平均法、Bootstrap 正态法求中位数的 95% 置信区间。`,
    solution: String.raw`
      <p>排序：\(38,53,54,62,65,69,70,71,73,75,77,80,82,87,91,103\)；样本中位数 \(\hat M=72\)。</p>
      <p><strong>（1）顺序统计量。</strong>\(n=16\)，二项搜索得 \(K_1=4\)，\(n-K_1+1=13\)，</p>
      $$[X_{(4)},X_{(13)}]=[62,82].$$
      <p><strong>（2）Walsh 平均。</strong>\(N_L=16\cdot17/2=136\)，\(K_1=56\)，\(N_L-K_1+1=81\)，</p>
      $$[W_{(56)},W_{(81)}]=[70.0,74.5].$$
      <p><strong>（3）Bootstrap 正态。</strong>\(B=1000\)，重抽中位数的标准差为 \(se_{boot}\)，</p>
      $$[72+z_{0.025}se_{boot},\ 72+z_{0.975}se_{boot}]
      =[64.73135,\ 79.26865].$$
      <p>课件输出与上述结果一致。参考 R 代码：</p>
      <pre class="code-block"><code>score &lt;- c(82,53,70,73,103,71,69,80,
           54,38,87,91,62,75,65,77)
n &lt;- length(score); alpha &lt;- 0.05
# (1) 顺序统计量
for (k in seq(1, n/2, 1)) {
  conf &lt;- pbinom(n-k, n, 0.5) - pbinom(k, n, 0.5)
  if (conf &lt; 1-alpha) { K1 &lt;- k-1; break }
}
sort.score &lt;- sort(score)
c(sort.score[K1], sort.score[n-K1+1])
# (2) Walsh 平均
walsh &lt;- NULL
for (i in 1:n) for (j in i:n)
  walsh &lt;- c(walsh, (score[i]+score[j])/2)
NL &lt;- length(walsh); walsh &lt;- sort(walsh)
for (k in seq(1, NL/2, 1)) {
  Fval &lt;- pbinom(NL-k, NL, 0.5) - pbinom(k, NL, 0.5)
  if (Fval &lt; 1-alpha) { IK &lt;- k-1; break }
}
c(walsh[IK], walsh[NL-IK+1])
# (3) Bootstrap 正态区间
B &lt;- 1000; TBoot &lt;- NULL
for (b in 1:B)
  TBoot &lt;- c(TBoot, median(sample(score, n, replace=TRUE)))
sd.boot &lt;- sd(TBoot); score.median &lt;- median(score)
c(score.median + qnorm(0.025)*sd.boot,
  score.median - qnorm(0.025)*sd.boot)</code></pre>
      <p>Bootstrap 的数值会随随机种子变化；正式作业建议加上 <code>set.seed()</code> 并报告所设种子。</p>
    `,
    result: String.raw`顺序统计量 \([62,82]\)；Walsh \([70.0,74.5]\)；Bootstrap \([64.73135,79.26865]\)。`
  },
  {
    id: 'nerve-ci',
    title: '神经传导数据 nerve：中位数的三种置信区间',
    summary: 'n=799 的 nerve 数据，求中位数 95% 置信区间的三种方法。',
    source: '第六周（4）—（6）',
    type: 'long',
    methodIds: ['ci-order', 'ci-walsh', 'ci-bootstrap'],
    level: '提高',
    question: String.raw`某神经传导数据 nerve 的样本量为 799。分别用顺序统计量、Walsh 平均法、Bootstrap 正态法求中位数的 95% 置信区间。`,
    solution: String.raw`
      <p><strong>（1）顺序统计量。</strong>\(n=799\)，搜索得 \(K_1=371\)，\(n-K_1+1=429\)，</p>
      $$[X_{(371)},X_{(429)}]=[0.14,0.16].$$
      <p><strong>（2）Walsh 平均。</strong>\(N_L=799\cdot800/2=319600\)，Walsh 平均的中位数为 0.185；按二项搜索取区间，课件输出</p>
      $$[W_{(IK)},W_{(N_L-IK+1)}]=[0.185,0.185].$$
      <p><strong>（3）Bootstrap 正态。</strong>原始中位数 0.15，\(B=1000\)，</p>
      $$[L_3,U_3]=[0.1384587,0.1615413].$$
      <p>注意：\(n\) 很大时 Walsh 平均有 319600 个，实际计算要留意内存与运行时间；Bootstrap 应设置随机种子以便复现。</p>
      <p>读入数据时建议用 <code>scan()</code>：</p>
      <pre class="code-block"><code>nerve &lt;- scan("D:/R_work/feican/nerve.txt")
length(nerve)   # [1] 799</code></pre>
      <p>课件指出：若用 <code>read.table()</code> 读取，最后一行只有 4 个数，会报 “line 160 did not have 5 elements”；加 <code>fill=TRUE</code> 虽能读入，却会错读成 5 个变量。因此用 <code>scan()</code> 读成数值向量更稳妥。其余三种区间的循环与成绩例题相同，把 <code>score</code> 换成 <code>nerve</code> 即可。</p>
    `,
    result: String.raw`顺序统计量 \([0.14,0.16]\)；Walsh \([0.185,0.185]\)；Bootstrap \([0.1384587,0.1615413]\)。`
  },
  {
    id: 'kw-ex',
    title: '三组独立样本：Kruskal-Wallis',
    summary: '三组独立样本，检验三组位置是否相同。',
    source: '教材型补例',
    type: 'long',
    methodIds: ['kw'],
    level: '基础',
    question: String.raw`A 组 \(12,15,14,13,16\)；B 组 \(18,20,17,19,21\)；C 组 \(25,22,24,23,26\)。取 \(\alpha=0.05\)，检验三组位置是否相同。`,
    solution: String.raw`
      <p>三组无重叠，混合编秩后 \(R_A=15,R_B=40,R_C=65\)，\(N=15\)。</p>
      $$H=\frac{12}{15\cdot16}\left(\frac{15^2}{5}+\frac{40^2}{5}+\frac{65^2}{5}\right)-3\cdot16=12.5.$$
      <p>\(df=2\)，\(\chi^2_{0.95}(2)=5.991\)。\(12.5>5.991\)（\(p\approx0.00193\)），拒绝“三组位置相同”。</p>
    `,
    result: String.raw`\(H=12.5\)，\(df=2\)，拒绝三组位置相同。`
  },
  {
    id: 'friedman-ex',
    title: '5 个区组、3 个处理的随机区组',
    summary: '5 个区组 × 3 种处理的随机区组设计，检验处理效应。',
    source: '教材型补例',
    type: 'long',
    methodIds: ['friedman'],
    level: '基础',
    question: String.raw`5 个区组接受 3 种处理，数据（行=区组，列=处理）为 \(\begin{pmatrix}10&12&15\\9&16&14\\11&8&13\\7&10&12\\10&14&9\end{pmatrix}\)。取 \(\alpha=0.05\)，检验三种处理效应是否相同。`,
    solution: String.raw`
      <p>区组内编秩：</p>
      $$\begin{pmatrix}1&2&3\\1&3&2\\2&1&3\\1&2&3\\2&3&1\end{pmatrix},$$
      <p>秩和 \(R=(7,11,12)\)，\(b=5,k=3\)。</p>
      $$Q=\frac{12}{5\cdot3\cdot4}(7^2+11^2+12^2)-3\cdot5\cdot4=2.8.$$
      <p>\(df=2\)，\(\chi^2_{0.95}(2)=5.991\)。\(2.8&lt;5.991\)（\(p\approx0.2466\)），不能拒绝三种处理效应相同。</p>
    `,
    result: String.raw`\(Q=2.8&lt;5.991\)，不能拒绝处理效应相同。`
  }
];

const SHORT_ANSWERS = [
  {
    id: 'param-vs-nonparam',
    title: '参数统计与非参数统计的区别',
    question: String.raw`参数统计与非参数统计有什么区别？各自优缺点是什么？`,
    points: [
      '参数统计：先假定总体分布形式（如正态），再估计有限个参数（均值、方差等），常用 t、F、卡方检验。',
      '非参数统计：不依赖具体分布形式，或只做很弱假设，常用秩、符号、游程、经验分布等。',
      '优点：分布假设弱、对异常值稳健、可处理有序分类数据、小样本也可用。',
      '缺点：信息利用较少、相对效率可能较低、大样本近似与临界表选择更麻烦、解释不如参数模型直观。',
      '选择：分布假设可靠且样本量够，参数方法效率高；偏态/异常值/等级数据/分布未知时用非参数。'
    ],
    memory: '参数靠分布，非参靠秩序；稳健换效率。'
  },
  {
    id: 'rank',
    title: '秩统计量的含义与优点',
    question: String.raw`什么是秩统计量？它有哪些优点？`,
    points: [
      '秩：把样本从小到大排序后，观测所处的位置（1,2,…,n）；相同值取平均秩。',
      '优点：只依赖相对大小，不受量纲影响；对异常值稳健；不需要正态假设；适用于有序数据。',
      '秩检验把原始数据转化为秩，原假设下秩的排列分布往往与总体分布无关（分布自由）。',
      '代价：丢失原始数值的大小信息，效率可能低于参数检验。'
    ],
    memory: '秩＝位置；稳健、分布自由，但损失幅度信息。'
  },
  {
    id: 'are',
    title: '相对效率 ARE',
    question: String.raw`什么是检验的相对效率 ARE？`,
    points: [
      'ARE（Asymptotic Relative Efficiency）：在使两类方法达到同样检验功效所需样本量之比。',
      '例如，若 ARE=0.95，表示非参数方法大致需要 1/0.95 倍的样本量才能达到参数方法同样功效。',
      '正态总体下，Wilcoxon 符号秩相对 t 检验的 ARE 约为 0.955；符号检验约 0.637。',
      '非参数方法在正态下可能略损失效率，但在偏态/厚尾下可能反超参数方法。'
    ],
    memory: '同样功效，所需样本量之比；非参不是总低效。'
  },
  {
    id: 'runs-use',
    title: '游程检验的用途',
    question: String.raw`游程检验有什么用途？`,
    points: [
      '检验一个二分类序列的随机性，而不是检验位置或分布参数。',
      '游程数太少：同类观测连续聚集；游程数太多：正负交替过度；二者都可能否定随机性。',
      '可用于质量控制中“生产过程是否随机”、序列是否随机排列等。',
      '推广：可把数值按给定阈值转成 +/− 或 0/1 序列；只能识别随机性，不能识别趋势类型。'
    ],
    memory: '游程看随机；过少是聚集，过多是交替。'
  },
  {
    id: 'kde-bandwidth',
    title: '核密度估计中窗宽的作用',
    question: String.raw`核密度估计中窗宽 h 如何影响估计？核函数呢？`,
    points: [
      'h 越大：曲线越平滑，偏差增大，可能掩盖多峰/细节（过平滑）。',
      'h 越小：曲线越贴近数据，方差增大，出现锯齿/伪波动（欠平滑）。',
      '核函数决定局部权重形状，但通常不如 h 重要；高斯核、Epanechnikov 核常用。',
      '窗宽可用经验法则、交叉验证等选择；报告结果时应说明核函数与 h。'
    ],
    memory: '小 h 方差大，大 h 偏差大。'
  },
  {
    id: 'spearman-pearson',
    title: 'Spearman 与 Pearson、Kendall τ',
    question: String.raw`Spearman 秩相关与 Pearson 相关有何区别？Kendall τ 的含义是什么？`,
    points: [
      'Pearson 衡量线性相关，要求变量数值可比；对异常值敏感。',
      'Spearman 对两变量分别编秩后求相关，衡量单调关系；对异常值稳健，不要求正态。',
      'Kendall τ 基于一致对/不一致对：同向变化对多则 τ 正，反向多则负；取值 [-1,1]。',
      'Spearman 用秩差/秩相关，Kendall 用配对的符号一致性；二者结论通常方向一致但数值不同。'
    ],
    memory: 'Pearson 看线性，Spearman 看单调，Kendall 看配对一致性。'
  },
  {
    id: 'kw-friedman',
    title: 'Kruskal-Wallis 与 Friedman 的核心区别',
    question: String.raw`Kruskal-Wallis 检验与 Friedman 检验的核心区别是什么？`,
    points: [
      '设计不同：KW 用于 k 组独立样本；Friedman 用于随机区组/配伍设计，b 个区组、k 个处理。',
      '编秩方式不同：KW 把所有样本混合编秩；Friedman 在每个区组内部单独编秩。',
      '统计量不同：KW 用 H；Friedman 用 Q，自由度均为 k−1。',
      'KW 拒绝说明至少两组位置不同；Friedman 拒绝说明至少两个处理效应不同。'
    ],
    memory: 'KW 混合编秩，Friedman 区组内编秩。'
  },
  {
    id: 'independence-homogeneity',
    title: '独立性检验与齐性检验的区别',
    question: String.raw`卡方独立性检验与齐性检验在假设上有什么区别？`,
    points: [
      '独立性：一个总体中抽一组样本，同时记录两个分类变量，检验两变量是否独立。',
      '齐性：从多个总体（各组）分别抽取样本，对同一个分类变量计数，检验各总体分布是否相同。',
      '计算公式相同，自由度都是 (r−1)(s−1)；区别在抽样设计与结论解释。',
      '答题时先交代抽样结构，再写 H0，避免“公式对但假设写错”。'
    ],
    memory: '独立性是一个总体两个变量；齐性是多个总体一个变量。'
  },
  {
    id: 'scale-vs-location',
    title: 'Mood/Moses 是尺度检验',
    question: String.raw`Mood 与 Moses 检验是位置检验还是尺度检验？`,
    points: [
      '二者都是尺度（离散程度/方差）检验，不是位置（均值/中位数）检验。',
      'Mood：混合编秩，用秩到中心的平方和比较两组的离散程度。',
      'Moses：把每组随机分成子组，比较子组内平方和，对异常值更稳健。',
      '若两组位置明显不同，尺度检验的结论可能受位置差异干扰，应先检查位置。'
    ],
    memory: 'Mood/Moses 看波动，不看高低。'
  }
];

const DIAGNOSE_RULES = [
  { id: 'sign', strong: ['符号检验', '正负号', '正号个数', '负号个数'], weak: ['配对', '中位数', '差值', '二项分布'] },
  { id: 'wilcoxon-signed', strong: ['Wilcoxon符号秩', 'Wilcoxon 符号秩', '符号秩', '正秩和', '负秩和', 'W+'], weak: ['配对', '对称', '差值绝对值', '单样本'] },
  { id: 'cox-stuart', strong: ['Cox-Stuart', 'Cox Stuart', '趋势检验', '单调趋势'], weak: ['时间顺序', '前后配对', '上升', '下降'] },
  { id: 'runs', strong: ['游程', '游程数', '随机游程'], weak: ['随机性', '0-1', '序列', '是否随机'] },
  { id: 'chi-gof', strong: ['拟合优度', '理论频数', '期望频数', '卡方拟合'], weak: ['分布', '频数', '比例', '均匀'] },
  { id: 'ks-one', strong: ['K-S', 'Kolmogorov', '柯尔莫哥洛夫', '经验分布', '最大差值'], weak: ['指定分布', '连续', '是否服从'] },
  { id: 'ci-order', strong: ['顺序统计量', '次序统计量', 'X(K1)', 'K1', '覆盖概率'], weak: ['中位数', '置信区间', '95%', '分位数'] },
  { id: 'ci-walsh', strong: ['Walsh', 'Walsh平均', 'Walsh 平均'], weak: ['中位数', '置信区间', '成对平均'] },
  { id: 'ci-bootstrap', strong: ['Bootstrap', '自助法', '重抽样', 'TBoot', 'bootstrap'], weak: ['中位数', '置信区间', '标准误', '1000'] },
  { id: 'brown-mood', strong: ['Brown-Mood', 'Brown Mood', '中位数检验', '合并中位数', '共同中位数'], weak: ['两组', '独立', '中位数', '2×2'] },
  { id: 'wmw', strong: ['Mann-Whitney', 'Mann Whitney', 'Wilcoxon秩和', 'Wilcoxon 秩和', 'W-M-W', 'U检验', 'U 检验'], weak: ['两组', '独立样本', '位置', '秩和'] },
  { id: 'mood', strong: ['Mood检验', 'Mood 检验', 'Mood方差', 'Mood尺度'], weak: ['两组', '尺度', '离散程度', '方差'] },
  { id: 'moses', strong: ['Moses', 'Moses方差', '子组', '组内平方和'], weak: ['尺度', '离散', '异常值', '波动'] },
  { id: 'kw', strong: ['Kruskal-Wallis', 'Kruskal Wallis', 'Kruskal', 'H检验', '单因素方差'], weak: ['三组', '多组', '独立', '位置'] },
  { id: 'jt', strong: ['Jonckheere', 'Terpstra', 'J-T', '有序备择', '剂量'], weak: ['多组', '递增', '递减', '趋势', '独立'] },
  { id: 'friedman', strong: ['Friedman', '随机区组', '配伍组', '区组内编秩'], weak: ['处理', '区组', '多组', '秩'] },
  { id: 'cochran', strong: ['Cochran', 'Cochran Q', 'CochranQ', 'Q检验', '推销员', '满意记1', '满意记 1', '0/1', '0或1'], weak: ['0-1', '二分类', '区组', '多个处理', '同一批'] },
  { id: 'contingency', strong: ['列联表', '独立性检验', 'r×s', 'R×C', '卡方独立性'], weak: ['两个分类变量', '分类', '频数', '独立'] },
  { id: 'homogeneity', strong: ['齐性检验', '同质性', '多个总体', '分布相同'], weak: ['列联表', '分类', '组间', '频数'] },
  { id: 'fisher', strong: ['Fisher精确', 'Fisher 精确', '期望频数小于5', '期望频数小于 5', '四格表'], weak: ['2×2', '小样本', '列联表', '分类', '精确概率'] },
  { id: 'ridit', strong: ['Ridit', '参照组', '等级资料', '疗效'], weak: ['有序分类', '多组', '等级', '平均Ridit'] },
  { id: 'spearman', strong: ['Spearman', '斯皮尔曼', '秩相关', '单调相关', '有序变量', 'rs', 'r_s'], weak: ['单调', '相关', '两个变量', '秩'] },
  { id: 'kendall', strong: ['Kendall', '肯德尔', 'tau', 'τ', '一致对', '不一致对'], weak: ['相关', '等级', '两个变量', '协同'] },
  { id: 'kde', strong: ['核密度', 'KDE', '窗宽', '带宽', 'density'], weak: ['密度估计', '直方图', '核函数', '分布'] },
  { id: 'kernel-reg', strong: ['核回归', 'Nadaraya', 'Watson', '局部多项式', '非参数回归'], weak: ['回归', '核函数', '窗宽', '拟合'] }
];

const METHOD_BY_ID = Object.fromEntries(METHODS.map(m => [m.id, m]));
const METHOD_MAP = METHOD_BY_ID;
