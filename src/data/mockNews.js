export const mockNewsEvents = [
  {
    id: 1,
    headline: "Fed Signals Potential Rate Cuts Amid Cooling Inflation Data",
    preview: "The Federal Reserve indicated a more dovish stance as recent economic data shows inflation continuing to moderate...",
    article: `The Federal Reserve has signaled a potential shift in monetary policy, with several officials suggesting that interest rate cuts could be on the horizon as inflation data continues to cool.

In a series of statements released today, Fed officials noted that the latest Consumer Price Index (CPI) readings show inflation trending toward the central bank's 2% target. The core CPI, which excludes volatile food and energy prices, rose just 0.2% in the most recent month, marking the smallest increase in over two years.

"We're seeing encouraging signs that our policy measures are having the intended effect," said one senior Fed official, speaking on condition of anonymity. "While we remain data-dependent, the path toward normalization is becoming clearer."

Market participants have responded enthusiastically to the news, with equity futures rising sharply in pre-market trading. The tech-heavy Nasdaq is poised to open nearly 2% higher, while the S&P 500 is expected to gap up by approximately 1.5%.

Bond markets have also reacted, with the 10-year Treasury yield falling to its lowest level in three months. This movement reflects expectations that lower interest rates will make fixed-income investments less attractive relative to equities.

Financial sector stocks are showing mixed reactions. While lower rates could compress net interest margins for banks, the prospect of increased economic activity and loan demand is providing some offset.

Analysts at major investment banks are revising their year-end targets upward, with some now predicting the S&P 500 could reach new all-time highs before the end of the quarter.`,
    affectedStocks: ['SPY', 'QQQ', 'JPM', 'BAC', 'GS'],
    sentiment: 'bullish',
    impactLevel: 'high',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  {
    id: 2,
    headline: "NVIDIA Unveils Next-Gen AI Chip with 3x Performance Gains",
    preview: "The semiconductor giant announced its latest breakthrough in AI computing, promising unprecedented performance improvements...",
    article: `NVIDIA Corporation has unveiled its next-generation artificial intelligence processor, claiming performance improvements of up to three times over its current flagship chip.

The announcement, made at a special technology showcase event, sent shockwaves through the semiconductor industry and broader tech sector. NVIDIA CEO presented the new chip architecture, codenamed "Prometheus," as a quantum leap in AI computing capabilities.

"This isn't just an incremental improvement," the CEO stated during the presentation. "Prometheus represents a fundamental reimagining of how AI workloads can be processed. We're talking about training models that previously took weeks in just days."

The new chip features a revolutionary memory architecture that addresses one of the key bottlenecks in AI computing: data movement. By implementing a novel approach to on-chip memory, NVIDIA engineers have reduced latency by 70% while simultaneously increasing throughput.

Key specifications of the Prometheus chip include:
- 180 billion transistors (up from 80 billion in the previous generation)
- 288GB of HBM4 memory with 12TB/s bandwidth
- Support for new FP4 precision for inference workloads
- 40% improvement in power efficiency

Major cloud providers including Amazon Web Services, Microsoft Azure, and Google Cloud have already committed to deploying the new chips in their data centers. Enterprise customers are reportedly placing orders months in advance, with some industry observers predicting supply constraints through the end of next year.

Competitor stocks, including AMD and Intel, saw significant pressure following the announcement, with both declining more than 3% in after-hours trading.`,
    affectedStocks: ['NVDA', 'AMD', 'INTC', 'MSFT', 'GOOGL'],
    sentiment: 'bullish',
    impactLevel: 'high',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: 3,
    headline: "Tesla Faces Recall of 500,000 Vehicles Over Safety Concerns",
    preview: "The electric vehicle maker announced a voluntary recall affecting its Model 3 and Model Y vehicles due to a potential steering issue...",
    article: `Tesla Inc. has announced a voluntary recall of approximately 500,000 vehicles, affecting Model 3 and Model Y units manufactured between 2022 and 2024, due to potential steering system concerns.

The recall, one of the largest in the company's history, was initiated after the National Highway Traffic Safety Administration (NHTSA) received reports of steering components that may not have been properly torqued during assembly.

"While we have not received any reports of accidents or injuries related to this issue, we are taking proactive measures to ensure the safety of our customers," Tesla stated in an official communication. "The fix involves a software update and, in some cases, a physical inspection at a Tesla service center."

The news sent Tesla shares tumbling more than 4% in pre-market trading, erasing gains made earlier in the week following positive delivery numbers. Analysts estimate the recall could cost the company between $150 million and $200 million.

Industry experts note that while recalls are common in the automotive industry, the scale and nature of this particular issue raise questions about Tesla's quality control processes.

"This is concerning because it's a fundamental assembly issue, not a software glitch that can be fixed over-the-air," said an automotive industry analyst. "It suggests there may be systemic problems in their manufacturing process that need to be addressed."

Tesla has set up a dedicated webpage for affected owners to check if their vehicle is included in the recall and schedule service appointments. The company expects the recall process to be completed within the next six months.

Competitor EV stocks, including Rivian and Lucid, saw modest gains as some investors looked for alternative plays in the electric vehicle space.`,
    affectedStocks: ['TSLA', 'RIVN', 'LCID', 'F', 'GM'],
    sentiment: 'bearish',
    impactLevel: 'medium',
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
  {
    id: 4,
    headline: "Apple's Mixed Reality Headset Sales Exceed Analyst Expectations",
    preview: "First quarter sales data shows Apple's Vision Pro achieving stronger-than-expected adoption in enterprise markets...",
    article: `Apple Inc.'s Vision Pro mixed reality headset has exceeded analyst expectations in its first full quarter of availability, with sales particularly strong in enterprise and professional markets.

According to supply chain data and analyst estimates, Apple shipped approximately 600,000 units in the quarter, surpassing the consensus estimate of 400,000 units. The $3,499 device has found unexpected traction in sectors including healthcare, architecture, and engineering.

"We're seeing significant enterprise adoption that wasn't fully anticipated," noted a technology analyst at a major investment bank. "Companies are buying these in bulk for training, design review, and collaborative work applications."

Apple has remained characteristically tight-lipped about specific sales figures, but during its recent earnings call, CEO Tim Cook described Vision Pro adoption as "encouraging" and highlighted several enterprise partnerships.

Notable enterprise deployments include:
- A major hospital system using Vision Pro for surgical training
- An aerospace company employing the device for aircraft design reviews
- A global architecture firm using spatial computing for client presentations

The success has prompted Apple to accelerate development of a more affordable version, reportedly targeting a $1,500-$2,000 price point for release next year. This consumer-focused model would sacrifice some display resolution and processing power in favor of accessibility.

Apple shares rose 2.3% following the report, with the broader tech sector also seeing gains. Component suppliers, including Sony (which provides the micro-OLED displays) and TSMC (which manufactures the M2 chip), also benefited from the positive sentiment.

Analysts are now revising their full-year estimates upward, with some predicting Vision Pro could contribute $4-5 billion in revenue for Apple's fiscal year.`,
    affectedStocks: ['AAPL', 'META', 'SONY', 'TSM', 'QCOM'],
    sentiment: 'bullish',
    impactLevel: 'medium',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: 5,
    headline: "Major Cybersecurity Breach Affects Multiple Fortune 500 Companies",
    preview: "A sophisticated attack on a popular enterprise software platform has compromised data from dozens of major corporations...",
    article: `A significant cybersecurity breach affecting a widely-used enterprise software platform has compromised sensitive data from dozens of Fortune 500 companies, according to security researchers and affected organizations.

The attack, discovered over the weekend by a cybersecurity firm's threat intelligence team, exploited a previously unknown vulnerability in the software's authentication system. Preliminary estimates suggest that corporate data from at least 50 major companies may have been accessed.

"This is one of the most sophisticated supply chain attacks we've seen," said the chief security officer at a leading cybersecurity firm. "The attackers had access for potentially several weeks before detection, which is concerning given the sensitivity of the data involved."

The affected software platform, which provides enterprise resource planning (ERP) services to thousands of organizations worldwide, has issued an emergency patch and is working with law enforcement agencies including the FBI and international partners.

Companies known to be affected include major players in the financial services, healthcare, and technology sectors. Several have issued statements acknowledging the breach and notifying potentially affected customers.

The incident has sparked a rally in cybersecurity stocks, with companies like CrowdStrike, Palo Alto Networks, and Fortinet seeing gains of 5-8% in morning trading. Investors are betting that the high-profile breach will accelerate enterprise security spending.

"Every CISO in America is going to be asking for a bigger budget after this," noted an analyst covering the cybersecurity sector. "This is exactly the kind of wake-up call that drives security investment."

The software vendor's stock has fallen more than 15% on the news, while companies that provide competing solutions have seen significant interest from investors seeking to capitalize on potential customer migration.`,
    affectedStocks: ['CRWD', 'PANW', 'FTNT', 'ZS', 'OKTA'],
    sentiment: 'mixed',
    impactLevel: 'high',
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
  },
];

export const catInsights = [
  {
    id: 1,
    message: "Meow! I noticed NVDA is up 15% this week. The AI chip demand is still purr-fectly strong! 🐱",
    type: "observation",
    relatedStock: "NVDA"
  },
  {
    id: 2,
    message: "Paws for thought: The Fed's dovish signals usually mean tech stocks get extra treats. Consider your positions! 🐾",
    type: "insight",
    relatedStock: "QQQ"
  },
  {
    id: 3,
    message: "Cat-astrophe alert! TSLA's recall news might create a buying opportunity for patient investors. 😺",
    type: "alert",
    relatedStock: "TSLA"
  },
  {
    id: 4,
    message: "Whisker wisdom: Your portfolio is overweight in tech. Maybe diversify with some defensive plays? 🐈",
    type: "advice",
    relatedStock: null
  },
  {
    id: 5,
    message: "I've been watching the cybersecurity sector like a cat watches a laser pointer. CRWD looking interesting! ✨",
    type: "observation",
    relatedStock: "CRWD"
  }
];
