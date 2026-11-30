import type { Project } from '@/lib/types'

export const mlFinancialMarkets: Project = {
  slug: 'machine-learning-financial-markets',
  order: 1,
  featured: true,
  category: 'university',
  title: {
    en: 'Machine Learning for Financial Markets',
    zh: '金融市场中的机器学习',
  },
  tagline: {
    en: 'Predicting stock returns and volatility from historical Nasdaq-100 data.',
    zh: '基于纳斯达克 100 历史数据预测股票收益与波动率。',
  },
  summary: {
    en: 'A university machine learning project investigating whether historical market data can be used to predict stock returns and volatility — with a strong focus on rigorous time-series validation and preventing data leakage.',
    zh: '一个大学机器学习项目，研究能否利用历史市场数据预测股票收益与波动率，并着重于严谨的时间序列验证与防止数据泄漏。',
  },
  context: {
    en: 'University of Nottingham · Machine Learning',
    zh: '诺丁汉大学 · 机器学习',
  },
  period: { en: '2026 – present', zh: '2026 年至今' },
  role: {
    en: 'Add your role (e.g. individual project or team member)',
    zh: '请填写您的角色（例如个人项目或团队成员）',
    placeholder: true,
  },
  stack: ['Python', 'pandas', 'NumPy', 'scikit-learn'],
  links: {
    github: undefined,
  },
  overview: [
    {
      en: 'This project explores the use of supervised machine learning to predict two quantities for Nasdaq-100 constituents: future returns and future volatility. Financial time series are noisy and non-stationary, so the emphasis is less on chasing a headline score and more on building an evaluation pipeline that can be trusted.',
      zh: '本项目探索使用监督式机器学习预测纳斯达克 100 成分股的两个指标：未来收益与未来波动率。金融时间序列噪声大且非平稳，因此重点不在于追求亮眼的分数，而在于构建一个可信的评估流程。',
    },
  ],
  problem: [
    {
      en: 'Market data is a classic trap for machine learning: random train/test splits, features computed with future information and look-ahead bias can all produce models that look excellent on paper and fail completely in practice.',
      zh: '市场数据是机器学习的经典陷阱：随机划分训练/测试集、使用未来信息计算特征以及前视偏差，都可能导致模型在纸面上表现优秀，但在实际中完全失效。',
    },
    {
      en: 'The question this project asks is: under a realistic, leakage-free evaluation setup, how much predictive signal is actually present — and is volatility more predictable than returns?',
      zh: '本项目提出的问题是：在真实且无数据泄漏的评估设置下，究竟存在多少预测信号？波动率是否比收益更可预测？',
    },
  ],
  approach: [
    {
      title: { en: 'Data preparation', zh: '数据准备' },
      body: {
        en: 'Historical market data for 87 Nasdaq-100 stocks was cleaned and aligned in Python with pandas and NumPy, and one-day and five-day returns were calculated as inputs for predicting the next trading session’s return. Add details on the data source, date range and how missing values were handled.',
        zh: '使用 Python（pandas 与 NumPy）清洗并对齐 87 只纳斯达克 100 成分股的历史市场数据，并计算一日与五日收益作为预测下一交易日收益的输入。请补充数据来源、时间范围以及缺失值的处理方式。',
        placeholder: true,
      },
    },
    {
      title: { en: 'Feature engineering', zh: '特征工程' },
      body: {
        en: 'Features were derived strictly from information available at each point in time. List the exact features used here (for example lagged returns, rolling volatility windows or volume-based indicators).',
        zh: '所有特征均严格基于各时间点可获得的信息构建。请在此列出实际使用的特征（例如滞后收益、滚动波动率窗口或成交量指标）。',
        placeholder: true,
      },
    },
    {
      title: { en: 'Time-series validation', zh: '时间序列验证' },
      body: {
        en: 'Instead of shuffled cross-validation, models were evaluated with chronological splits so that every prediction is made using only past data. Describe the exact scheme used (e.g. walk-forward or expanding-window validation).',
        zh: '模型评估未使用随机打乱的交叉验证，而是采用按时间顺序的划分，确保每次预测仅使用过去的数据。请说明具体方案（例如滚动前移或扩展窗口验证）。',
        placeholder: true,
      },
    },
    {
      title: { en: 'Data leakage prevention', zh: '防止数据泄漏' },
      body: {
        en: 'Scaling and other preprocessing steps were fitted on training folds only, and targets were constructed so that no future information could leak into the features. Add any specific safeguards you implemented.',
        zh: '标准化等预处理步骤仅在训练折上拟合，目标变量的构造方式确保未来信息不会泄漏到特征中。请补充您实施的具体防护措施。',
        placeholder: true,
      },
    },
    {
      title: { en: 'Model evaluation', zh: '模型评估' },
      body: {
        en: 'Models built with scikit-learn were compared against simple baselines. List the models and metrics used (e.g. RMSE, R², directional accuracy).',
        zh: '使用 scikit-learn 构建的模型与简单基线进行比较。请列出所使用的模型与评估指标（例如 RMSE、R²、方向准确率）。',
        placeholder: true,
      },
    },
  ],
  contributions: [
    {
      en: 'Describe your individual contributions — for example, which parts of the data pipeline, feature engineering, validation design or analysis you were responsible for.',
      zh: '请描述您的个人贡献，例如您负责的数据流程、特征工程、验证设计或分析部分。',
      placeholder: true,
    },
  ],
  media: [
    {
      kind: 'chart',
      caption: {
        en: 'Model performance compared with baselines',
        zh: '模型与基线的性能对比',
      },
    },
    {
      kind: 'chart',
      caption: {
        en: 'Predicted vs. realised volatility over the test period',
        zh: '测试期内预测波动率与实际波动率对比',
      },
    },
    {
      kind: 'diagram',
      caption: {
        en: 'Time-series validation scheme',
        zh: '时间序列验证方案示意',
      },
    },
  ],
  results: [
    {
      en: 'Add your experimental results here — key metrics for each model, comparisons with baselines and any differences between return and volatility prediction.',
      zh: '请在此填写实验结果：各模型的关键指标、与基线的比较，以及收益预测与波动率预测之间的差异。',
      placeholder: true,
    },
  ],
  lessons: [
    {
      en: 'Add your reflections — what you learned about evaluating models on financial data, and what you would do differently next time.',
      zh: '请填写您的反思：在金融数据上评估模型的心得，以及下次会如何改进。',
      placeholder: true,
    },
  ],
}
