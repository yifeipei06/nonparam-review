/* 按任课教师画的重点顺序补充的方法、角色标记与题库调整 */

const EXTRA_METHODS = [
  {
    id: 'concepts',
    no: 0,
    chapter: 1,
    title: '基础概念：顺序统计量、分位数、秩与结',
    subtitle: 'Order Statistics, Quantiles, Ranks & Ties',
    tags: ['第 1 章', '概念', '秩'],
    keywords: ['顺序统计量', '分位数', '秩', '结', '结长'],
    scene: String.raw`
      <p>开卷时最常用、也最容易混的四个名词：<strong>顺序统计量</strong>、<strong>样本分位数</strong>、<strong>秩</strong>、<strong>结长</strong>。后面所有秩检验都建立在这四个概念上。</p>
    `,
    principle: String.raw`
      <ul>
        <li><strong>顺序统计量：</strong>把样本从小到大排列为
        \[
        X_{(1)}\le X_{(2)}\le\cdots\le X_{(n)},
        \]
        第 \(i\) 个位置上的 \(X_{(i)}\) 就是第 \(i\) 个顺序统计量。</li>
        <li><strong>样本分位数：</strong>第 \(p\) 分位数是使“至少有 \(np\) 个观测不超过它”的位置。中位数是 \(p=0.5\) 的分位数；偶数样本通常取中间两个数的平均。</li>
        <li><strong>秩：</strong>每个观测在排序后的位置。无结时，最小值为 1，最大值为 \(n\)，秩和恒为
        \[
        1+2+\cdots+n=\frac{n(n+1)}2.
        \]</li>
        <li><strong>结与结长：</strong>相同观测值称为“结”；一组相同值的个数称为结长 \(t_j\)。有结时取平均秩，例如两个并列第 2、3 位，各取 \(2.5\)。</li>
      </ul>
    `,
    steps: String.raw`
      <ol>
        <li>把原始数据从小到大排序，写出 \(X_{(1)},\ldots,X_{(n)}\)。</li>
        <li>出现相同值：把这几个位置的名次相加再除以个数，得到平均秩。</li>
        <li>记录每个结的结长 \(t_j\)，后面做结修正时要用
        \[
        \sum_j(t_j^3-t_j).
        \]</li>
        <li>检查无结时秩和是否为 \(n(n+1)/2\)，可用于检查编秩是否漏项。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>“顺序统计量”是排序后的<strong>数值</strong>，“秩”是排序后的<strong>位置编号</strong>，两者不要混。</li>
        <li>有结必须取平均秩；做正态近似时要考虑结修正。</li>
        <li>结长是“相同值的个数”，不是“相同值本身”。</li>
        <li>考试画重点里的“无结数据的秩、有结数据的秩、结长”都属于基本操作题。</li>
      </ul>
    `,
    example: {
      title: '有结数据的编秩',
      source: '课堂基础题',
      question: '样本为 \(4,6,6,9,15\)。求顺序统计量、秩、结长与秩和。',
      answer: String.raw`
        <p>排序后：\(X_{(1)}=4,X_{(2)}=6,X_{(3)}=6,X_{(4)}=9,X_{(5)}=15\)。</p>
        <p>两个 6 并列第 2、3 位，平均秩为 \((2+3)/2=2.5\)。因此秩为 \(1,2.5,2.5,4,5\)，结长 \(t_1=2\)。</p>
        $$1+2.5+2.5+4+5=15=\frac{5\cdot6}{2}.$$
      `
    }
  },
  {
    id: 'normal-scores',
    no: 0,
    chapter: 2,
    title: '正态记分检验',
    subtitle: 'Normal Scores Test',
    tags: ['单样本/两样本', '正态得分', '简答高频'],
    keywords: ['正态记分', '正态得分', 'Van der Waerden', '正态分位点', '渐近相对效率'],
    scene: String.raw`
      <p>题干问“为什么用正态分布的分位点代替秩”“正态记分检验的好处”时，重点答：<strong>把序数型秩转换成连续得分，改善大样本性质</strong>。</p>
    `,
    principle: String.raw`
      <p>先对样本编秩 \(R_i\)，再把秩换成标准正态分位点：</p>
      $$a_i=\Phi^{-1}\left(\frac{R_i}{n+1}\right).$$
      <p>用这些“正态得分”代替原始秩，做相应的单样本或两样本得分检验。得分近似正态、连续，能利用秩的顺序信息。</p>
    `,
    steps: String.raw`
      <ol>
        <li>对全部观测编秩，结取平均秩。</li>
        <li>计算每个秩的正态得分 \(a_i=\Phi^{-1}(R_i/(n+1))\)。</li>
        <li>按单样本/两样本的正态得分统计量求和或标准化。</li>
        <li>查正态临界值或做置换检验。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>它不是“检验数据是否正态”，而是“用正态分位点给秩打分”的位置检验。</li>
        <li>大样本性质较好，渐近相对效率通常高于 Wilcoxon 符号秩（对正态总体可接近 1）。</li>
        <li>它把有序数据转化成连续得分，便于后续线性模型/推断。</li>
      </ul>
    `,
    example: {
      title: '为什么用正态分位点代替秩？',
      source: '课堂选择题',
      question: '在正态记分检验中，为什么使用正态分布的分位点代替秩？',
      answer: String.raw`
        <p>核心原因是：<strong>正态记分具有更好的大样本性质，并把顺序数据转化为连续数据</strong>。它不是简化计算，也不是为了消除结，更不是“有分布假设”；它是给秩一个更优的得分尺度，从而提高检验的渐近效率。</p>
      `
    }
  },
  {
    id: 'multiple-comparison',
    no: 0,
    chapter: 4,
    title: '多重检验与两两比较',
    subtitle: 'Dunn & Hollander-Wolfe',
    tags: ['Kruskal-Wallis 后续', '两两比较', '多重检验'],
    keywords: ['多重检验', '两两比较', 'Dunn', 'Hollander-Wolfe', 'Bonferroni', 'H-W'],
    scene: String.raw`
      <p>Kruskal-Wallis 拒绝“各组位置相同”后，题目若问“具体哪两组不同”“两两比较怎么做”，用 Dunn 或 Hollander-Wolfe（H-W）多重比较。</p>
    `,
    principle: String.raw`
      <p>多组两两比较会多次使用检验，增加第一类错误。控制整体 \(\alpha\) 的方法有 Bonferroni、Dunn、Hollander-Wolfe 等。</p>
      <ul>
        <li>Bonferroni：把每次比较的显著性水平改为 \(\alpha/m\)，\(m\) 为比较次数。</li>
        <li>Dunn：对秩和之差标准化，再用调整后的临界值判断。</li>
        <li>H-W：把两两比较按差异大小排序，采用逐步下降的临界值。</li>
      </ul>
    `,
    steps: String.raw`
      <ol>
        <li>先做 Kruskal-Wallis，确认整体有差异，再进行两两比较。</li>
        <li>Dunn 统计量（未结修正）：
        \[
        Z_{ij}=\frac{\bar R_i-\bar R_j}{\sqrt{\frac{N(N+1)}{12}\left(\frac1{n_i}+\frac1{n_j}\right)}}.
        \]</li>
        <li>按课件选择调整后的显著性水平 \(\alpha^*\)，判断 \(|Z_{ij}|>\text{临界值}\) 是否成立。</li>
        <li>若用 H-W：\(k\) 组两两比较时，本课程采用
        \[
        \alpha^*=\frac{\alpha}{k(k-1)},\qquad
        |Z_{ij}|>z_{1-\alpha^*}.
        \]</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>两两比较必须在整体检验拒绝之后做，否则容易“乱比较”。</li>
        <li>比较次数变多，临界值会变严；不要仍用普通 \(z_{0.975}\) 或 \(\chi^2\) 临界值。</li>
        <li>H-W 的具体 \(\alpha^*\) 写法各教材可能不同；本课程课堂测试采用 \(k=5,\alpha=0.05\Rightarrow\alpha^*=0.05/(5\cdot4)=0.0025\)，临界值约 2.81。</li>
      </ul>
    `,
    example: {
      title: 'H-W 临界值',
      source: '课堂测试',
      question: 'Hollander-Wolfe 两两比较，\(k=5,\alpha=0.05\)。求 \(\alpha^*\) 与正态临界值。',
      answer: String.raw`
        $$\alpha^*=\frac{0.05}{5(5-1)}=0.0025,\qquad z_{1-0.0025}\approx2.81.$$
        <p>所以每对比较的拒绝域是 \(|Z_{ij}|>2.81\)，而不是普通双侧的 1.96。</p>
      `
    }
  },
  {
    id: 'mcnemar',
    no: 0,
    chapter: 5,
    title: 'McNemar 检验',
    subtitle: 'McNemar Test',
    tags: ['配对二分类', '2×2 表', '选择高频'],
    keywords: ['McNemar', '配对卡方', '不一致格', 'b', 'c', '配对二分类'],
    scene: String.raw`
      <p>题干是<strong>同一批对象做两次二分类判断</strong>（前后、两种方法、配对病例），要比较两种判断的<strong>边际比例是否相同</strong>，用 McNemar 检验。</p>
      <ul>
        <li>配对 2×2 表：只使用不一致格 \(b,c\)。</li>
        <li>若问“两名医生的一致性/吻合度”，不是 McNemar，而是 Kappa。</li>
        <li>若两组是独立样本，不是 McNemar，而是卡方/Fisher。</li>
      </ul>
    `,
    principle: String.raw`
      <p>原假设下两种判断的边际比例相同，则不一致格 \(b,c\) 的期望应接近相等。检验统计量：</p>
      $$\chi^2=\frac{(b-c)^2}{b+c},$$
      <p>连续性校正：</p>
      $$\chi^2_c=\frac{(|b-c|-1)^2}{b+c},$$
      <p>自由度为 1；小样本可用精确二项检验。</p>
    `,
    steps: String.raw`
      <ol>
        <li>整理配对 2×2 表，标出 \(a,b,c,d\)，其中 \(b,c\) 是两种判断不一致的格子。</li>
        <li>建立假设：\(H_0\)：两种判断的边际比例相同；\(H_1\)：不同。</li>
        <li>计算 \(\chi^2=(b-c)^2/(b+c)\)，必要时做连续性校正。</li>
        <li>与 \(\chi^2_{0.95}(1)=3.841\) 比较；小样本用精确二项概率。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>McNemar 不是“检验一致性”，而是“检验边际比例是否相等”。</li>
        <li>Kappa 会使用整个列联表评价一致性；McNemar 只看不一致格。</li>
        <li>如果 \(b+c\) 很小，正态/卡方近似不可靠，应查精确二项分布。</li>
      </ul>
    `,
    example: {
      title: '配对二分类的 McNemar',
      source: '教材型微例',
      question: '配对 2×2 表中不一致格 \(b=18,c=6\)。取 \(\alpha=0.05\)，检验两种判断的边际比例是否相同。',
      answer: String.raw`
        $$\chi^2=\frac{(18-6)^2}{18+6}=6.00,\qquad
        \chi^2_c=\frac{(12-1)^2}{24}\approx5.04.$$
        <p>校正后仍大于 3.841，\(p\approx0.025\)，拒绝“边际比例相同”。</p>
      `
    }
  },
  {
    id: 'kendall-w',
    no: 0,
    chapter: 6,
    title: 'Kendall W 协和系数检验',
    subtitle: "Kendall's W (Coefficient of Concordance)",
    tags: ['多评委', '一致性', '秩'],
    keywords: ['Kendall W', '肯德尔W', '协和系数', '和谐系数', '多评委', '一致性'],
    scene: String.raw`
      <p>题干有<strong>多位评委</strong>对<strong>多个对象</strong>排名，问“评委们的意见是否一致”“整体排序是否一致”，用 Kendall W 协和系数。</p>
      <ul>
        <li>Kendall \(\tau\)：两个变量/两位评委之间的相关。</li>
        <li>Kendall W：多个评委对多个对象排序的整体一致性。</li>
      </ul>
    `,
    principle: String.raw`
      <p>设 \(m\) 位评委对 \(k\) 个对象评分/排名，对象 \(j\) 的秩和为 \(R_j\)。无结时：</p>
      $$W=\frac{12\sum_{j=1}^{k}R_j^2-3m^2k(k+1)^2}
      {m^2k(k^2-1)}.$$
      <p>\(W\in[0,1]\)：接近 1 表示评委排序高度一致，接近 0 表示不一致。</p>
    `,
    steps: String.raw`
      <ol>
        <li>每位评委分别对 \(k\) 个对象从 1 到 \(k\) 编秩（结取平均秩）。</li>
        <li>计算每个对象的秩和 \(R_j\)。</li>
        <li>代入 \(W\) 公式；有结时用结修正。</li>
        <li>检验：\(\chi^2=m(k-1)W\)，近似服从 \(\chi^2(k-1)\)；拒绝则说明评委间存在显著一致性。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>W 是“多评委整体一致性”，不是“两位评委的 Kappa”，也不是“两个变量的 Spearman”。</li>
        <li>W 不表示“谁排第一”，只表示排序的一致程度。</li>
        <li>评委人数 \(m\) 与对象个数 \(k\) 的符号不要弄反。</li>
      </ul>
    `,
    example: {
      title: '3 位评委对 4 个对象的排序',
      source: '教材型微例',
      question: '3 位评委对 A、B、C、D 四个对象排名，秩和分别为 \(3,7,8,12\)。求 Kendall W。',
      answer: String.raw`
        $$W=\frac{12(3^2+7^2+8^2+12^2)-3\cdot3^2\cdot4\cdot5^2}
        {3^2\cdot4(4^2-1)}
        =\frac{492}{540}\approx0.911.$$
        <p>\(\chi^2=m(k-1)W=3\cdot3\cdot0.911\approx8.20\)，\(df=3\)，\(p\approx0.042&lt;0.05\)，认为三位评委的排序显著一致。</p>
      `
    }
  },
  {
    id: 'kappa',
    no: 0,
    chapter: 6,
    title: 'Kappa 一致性检验',
    subtitle: "Cohen's Kappa",
    tags: ['两名评审者', '一致性', '分类数据'],
    keywords: ['Kappa', '一致性', '两名医生', '评审者', '吻合度'],
    scene: String.raw`
      <p>题干是<strong>两名评审者/两种诊断方法对同一批对象做分类判断</strong>，问“诊断结果的一致性/吻合程度”，用 Kappa 一致性检验。</p>
      <ul>
        <li>与 McNemar 的区别：Kappa 看“像不像”，使用全部格子；McNemar 看“边际比例差”，只看不一致格。</li>
        <li>与 Spearman 的区别：Kappa 用于分类判断的一致性，Spearman 用于两个有序变量的单调相关。</li>
      </ul>
    `,
    principle: String.raw`
      <p>观测一致率 \(p_o\) 减去“偶然一致率” \(p_e\)，再除以最大可能提升：</p>
      $$\kappa=\frac{p_o-p_e}{1-p_e}.$$
      <p>\(\kappa=1\) 完全一致，\(\kappa=0\) 与偶然一致无异；负值表示低于偶然一致。</p>
    `,
    steps: String.raw`
      <ol>
        <li>整理两名评审者的 \(r\times r\) 列联表。</li>
        <li>\(p_o=\sum_i O_{ii}/n\)，\(p_e=\sum_i (O_{i\cdot}/n)(O_{\cdot i}/n)\)。</li>
        <li>代入 \(\kappa=(p_o-p_e)/(1-p_e)\)。</li>
        <li>按 Landis-Koch 等标准描述一致性强度；必要时做显著性检验。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>“完全一致”意味着所有对象都落在对角线上，非对角格 \(b=c=0\)；但完全一致时仍要按列联表计算 Kappa。</li>
        <li>Kappa 会受边际分布影响；报告时最好同时给出 \(p_o\) 与 Kappa。</li>
        <li>Kappa 不是“相关”，也不是“因果”。</li>
      </ul>
    `,
    example: {
      title: '64 例诊断结果的一致性',
      source: '课堂测试',
      question: '甲、乙两名医生盲法诊断同一批 64 例患者，结果：\(a=26,b=6,c=4,d=28\)。求 Kappa。',
      answer: String.raw`
        <p>\(p_o=(26+28)/64=0.84375\)。甲阳性/阴性为 \(32/32\)，乙阳性/阴性为 \(30/34\)：</p>
        $$p_e=\frac{32\cdot30+32\cdot34}{64^2}=0.5000,$$
        $$\kappa=\frac{0.84375-0.5}{1-0.5}=0.6875.$$
        <p>提示中等偏上至良好的一致程度（Landis-Koch 标准约属 substantial）。若题目问“完全一致时 \(b,c\) 应为多少”，答 \(b=0,c=0\)。</p>
      `
    }
  },
  {
    id: 'median-reg',
    no: 0,
    chapter: 6,
    title: '中位数回归系数估计',
    subtitle: 'Theil-Sen & Brown-Mood Regression',
    tags: ['中位数回归', 'Theil', 'Brown-Mood', '稳健'],
    keywords: ['中位数回归', 'Theil', 'Theil-Sen', 'Brown-Mood', '最小绝对偏差', '稳健'],
    scene: String.raw`
      <p>题干要求“中位数回归系数估计”“Theil 方法”“Brown-Mood 方法估计斜率”，或问 OLS 与中位数回归区别时，用本节。</p>
    `,
    principle: String.raw`
      <p>中位数回归最小化绝对残差之和：</p>
      $$\min_{\beta_0,\beta_1}\sum_{i=1}^n|Y_i-\beta_0-\beta_1X_i|.$$
      <ul>
        <li><strong>Theil 斜率：</strong>所有两点斜率的中位数
        \[
        \hat\beta_1=\operatorname{median}\left\{\frac{Y_j-Y_i}{X_j-X_i}:i&lt;j,\ X_i\ne X_j\right\}.
        \]</li>
        <li><strong>Theil 截距：</strong>\(\hat\beta_0=\operatorname{median}\{Y_i-\hat\beta_1X_i\}\)。</li>
        <li><strong>Brown-Mood 斜率：</strong>按 \(X\) 的中位数把数据分成低、高两组，用两组 \(Y\) 的中位数之差除以两组 \(X\) 的中位数之差。</li>
      </ul>
    `,
    steps: String.raw`
      <ol>
        <li>所有 \(X_i\ne X_j\) 的点对，算斜率 \((Y_j-Y_i)/(X_j-X_i)\)。</li>
        <li>取这些斜率的中位数，得 \(\hat\beta_1\)。</li>
        <li>用每个观测算 \(Y_i-\hat\beta_1X_i\)，取中位数得 \(\hat\beta_0\)。</li>
        <li>若用 Brown-Mood：按 \(X\) 中位数分组，分别求 \(X,Y\) 中位数，再算斜率。</li>
        <li>若检验 \(H_0:\beta_1=\beta_0\)，可用 Theil 检验：检查 \(X_i\) 与 \(Y_i-\beta_0X_i\) 的 Kendall \(\tau\) 是否显著。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>OLS 描述条件均值，最小化残差平方和；中位数回归描述条件中位数，最小化绝对残差和。</li>
        <li>中位数回归对异常值稳健，偏态数据下更合适。</li>
        <li>若回归线正确，数据点应在直线两侧较均匀分布；Brown-Mood 还要求左右两侧的数据分布较平衡。</li>
      </ul>
    `,
    example: {
      title: 'Theil 斜率与截距',
      source: '教材型微例',
      question: '数据 \((1,2),(2,4),(3,5),(4,4),(5,6)\)。求 Theil 斜率与截距。',
      answer: String.raw`
        <p>10 个点对斜率中位数为 \(0.8333\)，故 \(\hat\beta_1=0.8333\)。</p>
        <p>计算 \(Y_i-0.8333X_i\)，取中位数得 \(\hat\beta_0=1.8333\)。中位数回归线约为</p>
        $$\hat Y=1.8333+0.8333X.$$
      `
    }
  },
  {
    id: 'quantile-reg',
    no: 0,
    chapter: 6,
    title: '线性分位数回归：思想与优缺点',
    subtitle: 'Quantile Regression (Concept Only)',
    tags: ['分位数回归', '思想', '不考计算'],
    keywords: ['分位数回归', 'quantile regression', '线性分位回归', '条件分位数', '损失函数'],
    exam: false,
    scene: String.raw`
      <p>本方法只考<strong>思想、损失函数、与 OLS 的区别、优缺点</strong>；线性分位回归的具体数值计算不考。</p>
    `,
    principle: String.raw`
      <p>分位数回归估计条件分位数 \(Q_\tau(Y|X)\)，最小化非对称绝对损失：</p>
      $$\min_\beta\sum_{i=1}^n\rho_\tau(Y_i-X_i'\beta),$$
      $$\rho_\tau(u)=u(\tau-I(u&lt;0)).$$
      <p>\(\tau\) 越大，越关注条件分布的上尾；\(\tau=0.5\) 是中位数回归。</p>
    `,
    steps: String.raw`
      <ol>
        <li>选分位数 \(\tau\in(0,1)\)（如 0.1、0.5、0.9）。</li>
        <li>对每个 \(\tau\) 解加权绝对残差最小化问题，得到一条条件分位数曲线。</li>
        <li>比较不同 \(\tau\) 的曲线，描述解释变量对分布不同位置的影响。</li>
        <li>计算题若出现“随机生成/线性分位数回归具体数值”，按老师要求可跳过；记思想即可。</li>
      </ol>
    `,
    notes: String.raw`
      <ul>
        <li>OLS 只描述条件均值；分位数回归能描述条件分布的中位数、上下尾，信息更完整。</li>
        <li>对异常值稳健；误差非正态、异方差时仍可用，不要求误差满足正态分布。</li>
        <li>\(\tau\) 高估上尾、低估下尾；损失函数对高估/低估赋予不同权重。</li>
        <li>缺点：解释不如均值回归直观；多分位数同时估计时计算量更大。</li>
      </ul>
    `,
    example: {
      title: '为什么分位数回归更稳健？',
      source: '课堂选择题',
      question: '数据有极端值或异方差时，分位数回归相对 OLS 的优势是什么？',
      answer: String.raw`
        <p>它最小化加权绝对残差，而不是平方残差；极端值不会被平方放大，且可针对条件分布的不同分位数建模，因此对异常值/厚尾/异方差更稳健，也能描述分布形状而不只是均值。</p>
      `
    }
  }
];

METHODS.push(...EXTRA_METHODS);
EXTRA_METHODS.forEach((m) => { METHOD_BY_ID[m.id] = m; });

/* 老师画重点的顺序 */
const METHOD_ORDER = [
  'concepts',
  'sign', 'cox-stuart', 'wilcoxon-signed', 'normal-scores', 'runs',
  'ci-order', 'ci-walsh', 'ci-bootstrap', 'chi-gof', 'ks-one',
  'brown-mood', 'wmw', 'mood', 'moses',
  'kw', 'multiple-comparison', 'jt', 'friedman', 'cochran',
  'contingency', 'homogeneity', 'fisher', 'mcnemar', 'ridit',
  'spearman', 'kendall', 'kendall-w', 'kappa', 'median-reg', 'quantile-reg',
  'kde', 'kernel-reg'
];

const ROLE_BY_ID = {
  concepts: '概念/简答',
  'normal-scores': '选择/简答',
  'multiple-comparison': '计算',
  mcnemar: '选择/公式',
  'kendall-w': '公式/简答',
  kappa: '选择/公式',
  'median-reg': '公式/简答',
  'quantile-reg': '思想/不考计算',
  'ci-bootstrap': '思想/不考数值',
  moses: '思想/不考计算',
  kde: '简答/公式',
  'kernel-reg': '简答/公式'
};

const NO_CALC_IDS = new Set(['concepts', 'normal-scores', 'ci-bootstrap', 'moses', 'quantile-reg']);

METHODS.forEach((m) => {
  m.role = ROLE_BY_ID[m.id] || '计算/简答';
  if (NO_CALC_IDS.has(m.id)) m.exam = false;
});

METHODS.sort((a, b) => {
  const ia = METHOD_ORDER.indexOf(a.id);
  const ib = METHOD_ORDER.indexOf(b.id);
  return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
});
METHODS.forEach((m, i) => { m.no = i + 1; });

/* 章节数量与说明 */
const CHAPTER_COUNTS = { 1: 1, 2: 10, 3: 4, 4: 5, 5: 5, 6: 6, 7: 1, 8: 1 };
CHAPTERS.forEach((c) => {
  c.count = CHAPTER_COUNTS[c.no] || 0;
  if (c.no === 1) {
    c.desc = '顺序统计量、分位数、秩与结';
  } else if (c.no === 6) {
    c.name = '秩相关与回归';
    c.desc = 'Spearman、Kendall、W、Kappa、中位数与分位回归';
  } else if (c.no === 4) {
    c.desc = 'KW、两两比较、有序与区组设计';
  } else if (c.no === 5) {
    c.desc = '列联表、Fisher、McNemar 与 Ridit';
  }
});

/* 计算题题库：随机重抽样类不进入自测卷 */
CALC_BANK.forEach((q) => {
  if (q.id === 'score-ci' || q.id === 'nerve-ci') q.examEligible = false;
});

CALC_BANK.push(
  {
    id: 'score-ci-ow',
    title: '16 名体测成绩：最短顺序区间 + Walsh 区间',
    summary: '按课堂“两步法”取最短 95% 顺序统计量区间，再用 Walsh 平均法。',
    source: '课堂测试 + 第六周（1）—（2）',
    type: 'long',
    methodIds: ['ci-order', 'ci-walsh'],
    level: '提高',
    examEligible: true,
    question: String.raw`16 名学生的成绩为 82, 53, 70, 73, 103, 71, 69, 80, 54, 38, 87, 91, 62, 75, 65, 77。按课堂“两步法”（枚举所有覆盖率 ≥95% 的候选，取长度最短者）求顺序统计量置信区间；再用 Walsh 平均法求区间。`,
    solution: String.raw`
      <p>排序：\(38,53,54,62,65,69,70,71,73,75,77,80,82,87,91,103\)；样本中位数 \(\hat M=72\)。</p>
      <p><strong>（1）顺序统计量（最短区间）。</strong>\(n=16\)，枚举所有覆盖率 ≥95% 的候选，其中最短为</p>
      $$[X_{(5)},X_{(13)}]=[65,82].$$
      <p>其覆盖概率 \(P(5\le B\le12)\approx0.9510>0.95\)。注意：若照第六周循环代码的对称口径 \(K_1=4\)，会得到 \([X_{(4)},X_{(13)}]=[62,82]\)，覆盖概率约 0.9788，但不是最短区间。考试按题干口径写。</p>
      <p><strong>（2）Walsh 平均。</strong>\(N_L=16\cdot17/2=136\)，搜索得 \(K_1=56\)，\(N_L-K_1+1=81\)：</p>
      $$[W_{(56)},W_{(81)}]=[70.0,74.5].$$
      <p>Bootstrap 部分只记思想，不进入本题计算。</p>
    `,
    result: String.raw`最短顺序区间 \([65,82]\)；Walsh \([70.0,74.5]\)。`
  },
  {
    id: 'nerve-ci-ow',
    title: 'nerve 数据：顺序统计量 + Walsh 区间',
    summary: 'n=799，只用顺序统计量与 Walsh 平均法求中位数 95% 置信区间。',
    source: '第六周（4）—（5）',
    type: 'long',
    methodIds: ['ci-order', 'ci-walsh'],
    level: '提高',
    examEligible: true,
    question: String.raw`某神经传导数据 nerve 的样本量为 799。只用顺序统计量法和 Walsh 平均法，求中位数的 95% 置信区间。`,
    solution: String.raw`
      <p><strong>（1）顺序统计量。</strong>\(n=799\)，搜索得 \(K_1=371\)，\(n-K_1+1=429\)：</p>
      $$[X_{(371)},X_{(429)}]=[0.14,0.16].$$
      <p><strong>（2）Walsh 平均。</strong>\(N_L=799\cdot800/2=319600\)，Walsh 平均的中位数为 0.185；按二项搜索得区间</p>
      $$[0.185,0.185].$$
      <p>Bootstrap 数值部分不考，只记思想。</p>
    `,
    result: String.raw`顺序统计量 \([0.14,0.16]\)；Walsh \([0.185,0.185]\)。`
  }
);

/* 新增简答题 */
SHORT_ANSWERS.push(
  {
    id: 'twobytwo-selection',
    title: '2×2 表题怎么选方法？',
    question: '同样是 2×2 表，什么时候用卡方、Fisher、McNemar、Kappa 或 Ridit？',
    points: [
      '两组独立样本 + 二分类：比较两组比例/独立性，用 Pearson 卡方；期望频数 <5 时改用 Fisher 精确检验。',
      '配对/匹配设计 + 二分类：同一批对象测两次，比较边际比例，用 McNemar；只看不一致格 b、c。',
      '两名评审者对同一批对象做分类，问“一致性”：用 Kappa；使用整张列联表，Kappa 不是检验边际比例。',
      '有序等级资料、多组比较：用 Ridit；若是有序变量与分组变量，不要硬套普通卡方。',
      '一个总体、只检验某分类比例是否符合预期：拟合优度；两个分类变量是否独立：独立性检验；多个总体分布是否相同：齐性检验（公式同独立性）。',
      '答题先写“抽样结构 + 数据类型 + 问的是关联/差异/一致性”，再写方法名与理由。'
    ],
    memory: '独立看卡方，小样本 Fisher；配对看 McNemar，一致性看 Kappa，等级看 Ridit。'
  },
  {
    id: 'kappa-mcnemar',
    title: 'Kappa 与 McNemar 的区别',
    question: 'Kappa 一致性检验与 McNemar 检验有什么区别？',
    points: [
      'Kappa：评价两名评审者/两种分类方法的一致性，使用整张列联表，比较“观测一致率”与“偶然一致率”。',
      'McNemar：配对二分类的边际比例检验，只使用不一致格 b、c，判断两种判断的阳性率是否相同。',
      'Kappa 回答“像不像”；McNemar 回答“边际比例差是否显著”。',
      '完全一致时 Kappa 最大，非对角格为 0；McNemar 在完全一致时 b+c=0，检验无法进行/无差异证据。'
    ],
    memory: 'Kappa 看整体一致，McNemar 看不一致格。'
  },
  {
    id: 'kendall-w',
    title: 'Kendall W 与 Kendall τ 的区别',
    question: 'Kendall W 协和系数与 Kendall τ 相关有什么不同？',
    points: [
      'Kendall τ：两个变量/两位评委之间的秩相关，基于一致对与不一致对。',
      'Kendall W：多位评委对多个对象排序的整体一致性，基于各对象的秩和。',
      'W 取值 0 到 1，越接近 1 越一致；检验用 χ²=m(k−1)W，df=k−1。',
      'τ 的符号表示方向，W 只表示一致程度，不表示方向。'
    ],
    memory: 'τ 是两者相关，W 是多人对多对象的一致。'
  },
  {
    id: 'normal-scores',
    title: '正态记分检验的优势',
    question: '正态记分检验为什么用正态分布的分位点代替秩？',
    points: [
      '把秩 R_i 换成标准正态分位点 Φ⁻¹(R_i/(n+1))，得到连续型得分。',
      '更好的大样本性质、较高的渐近相对效率；把顺序数据转化为连续数据。',
      '不是为了简化计算，也不是为了消除结；结仍取平均秩。',
      '注意：不是“检验数据是否服从正态分布”。'
    ],
    memory: '正态分位点给秩打分：大样本更优，序数变连续。'
  },
  {
    id: 'bootstrap-idea',
    title: 'Bootstrap 的思想（不考数值）',
    question: 'Bootstrap 置信区间的基本思想是什么？为什么每次结果可能不同？',
    points: [
      '用经验分布代替未知总体分布，对原始样本有放回地重复抽样，每次样本量仍为 n。',
      '重复 B 次，得到统计量的 Bootstrap 分布，用其标准差估计标准误，再构造正态/百分位/枢轴区间。',
      '每次重抽样是随机的，所以结果会随随机种子变化；考试若考，重点写“有放回、重复 B 次、估计标准误”。',
      '本课程明确：随机生成一组、每人结果不同的 Bootstrap 数值计算不考；只记思想与公式。'
    ],
    memory: '有放回重抽 B 次，用经验分布估标准误；随机结果不考数值。'
  },
  {
    id: 'median-reg',
    title: '中位数回归与 OLS 的区别',
    question: 'OLS 与中位数回归在损失函数和解释上有什么区别？Theil 与 Brown-Mood 怎么估计斜率？',
    points: [
      'OLS 最小化残差平方和，描述条件均值；中位数回归最小化绝对残差和，描述条件中位数。',
      '中位数回归对异常值/厚尾/偏态更稳健；OLS 对异常值敏感。',
      'Theil：所有两点斜率的中位数；截距用 Y_i−β₁X_i 的中位数。',
      'Brown-Mood：按 X 的中位数分成低、高两组，用两组 Y 中位数之差除以两组 X 中位数之差。',
      'Theil 检验：检查 X_i 与 Y_i−β₀X_i 的 Kendall τ 是否显著。'
    ],
    memory: 'OLS 均值平方，中位数绝对；Theil 中位斜率，BM 高低组中位差。'
  },
  {
    id: 'quantile-reg',
    title: '分位数回归的思想与优缺点（不考计算）',
    question: '分位数回归的思想、损失函数和优缺点是什么？',
    points: [
      '估计条件分位数 Q_τ(Y|X)，最小化非对称绝对损失 ρ_τ(u)=u(τ−I(u<0))。',
      'τ 越大越关注上尾；τ=0.5 是中位数回归；不同 τ 得到不同条件分位数曲线。',
      '优点：能描述分布不同位置、对异常值稳健、异方差/非正态下仍可用。',
      '缺点：解释不如均值直观；多分位数联合估计计算量更大；本课程不考数值计算。'
    ],
    memory: '分位数回归看分布，不只看均值；不考数值。'
  },
  {
    id: 'ci-order-idea',
    title: '顺序统计量置信区间的原理',
    question: '为什么顺序统计量可以构造中位数的分布自由置信区间？K1 怎么选？',
    points: [
      '中位数落在 X_(k) 与 X_(n-k+1) 之间，等价于“小于中位数的样本数” B~Bin(n,0.5) 落在相应范围。',
      '选 k 使 P(k≤B≤n−k)≥1−α，得到 [X_(k),X_(n−k+1)]。',
      '若有多个覆盖率达标的候选，课件讨论“选长度最短的区间”；考试按题目要求。',
      'Walsh 平均法把样本两两（含自身）平均，共 n(n+1)/2 个，再用同样二项搜索。'
    ],
    memory: '二项定下标，顺序统计量夹中位数；Walsh 是成对平均。'
  }
);

/* 诊断规则补充 */
DIAGNOSE_RULES.push(
  { id: 'normal-scores', strong: ['正态记分', '正态得分', 'Van der Waerden'], weak: ['分位点', '秩', '大样本'] },
  { id: 'multiple-comparison', strong: ['两两比较', '多重比较', 'Dunn', 'Hollander', 'H-W', 'Bonferroni'], weak: ['Kruskal-Wallis', '拒绝', '临界值'] },
  { id: 'mcnemar', strong: ['McNemar', '配对卡方', '不一致格'], weak: ['配对', '二分类', '2×2', 'b', 'c'] },
  { id: 'kendall-w', strong: ['Kendall W', '肯德尔W', '协和系数', '和谐系数', '多评委'], weak: ['一致性', '排序', '秩和'] },
  { id: 'kappa', strong: ['Kappa', 'κ', '两名医生', '评审者一致', '一致性检验'], weak: ['一致性', '列联表', '分类'] },
  { id: 'median-reg', strong: ['中位数回归', 'Theil', 'Theil-Sen', '最小绝对偏差', 'Brown-Mood回归'], weak: ['斜率', '稳健', '残差'] },
  { id: 'quantile-reg', strong: ['分位数回归', 'quantile regression', '线性分位回归'], weak: ['条件分位数', '损失函数', '异方差'] }
);
