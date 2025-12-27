/**
 * Simple deterministic logic to map user answers to a Web3 entry year.
 * The algorithm is intentionally playful yet consistent.
 */
export type Result = {
  year: number
  label: string
  quip: string
}

const yearLabels: Record<number, string> = {
  2017: '老韭菜',
  2018: '早期牛市',
  2019: '迷茫期',
  2020: 'DeFi 世代',
  2021: 'NFT 原住民',
  2022: '传统金融',
  2023: 'AI / 空投新兵',
}

const quips = [
  '你是那种把“HODL”当作生活方式的人！',
  '你对“FOMO”有着深刻的理解，真是太酷了！',
  '你对“DYOR”有着近乎宗教的信仰！',
  '你对“空投”有着近乎宗教的信仰！',
  '你对“AI”有着近乎宗教的信仰！',
  '你对“铭文”有着近乎宗教的信仰！',
  '你对“NFT”有着近乎宗教的信仰！',
  '你对“DeFi”有着近乎宗教的信仰！',
  '你对“比特币”有着近乎宗教的信仰！',
]

export function calculateResult(
  channel: string,
  experiences: string[],
  blackTalk: string,
): Result {
  // Base year from channel
  let baseYear = 2017
  switch (channel) {
    case '朋友圈':
      baseYear = 2017
      break
    case '论坛':
      baseYear = 2018
      break
    case '书籍':
      baseYear = 2019
      break
    case '其他':
      baseYear = 2020
      break
  }

  // Add points for each experience
  let points = experiences.length

  // Add points for black talk keywords
  const keywords = ['HODL', 'FOMO', 'DYOR', '空投', 'AI', '铭文', 'NFT', 'DeFi', '比特币']
  keywords.forEach((kw) => {
    if (blackTalk.includes(kw)) points += 1
  })

  // Cap points to 2 to keep year range tight
  const capped = Math.min(points, 2)

  const year = Math.min(Math.max(baseYear + capped, 2017), 2023)

  const label = yearLabels[year] ?? '未知'

  const quip = quips[Math.floor(Math.random() * quips.length)]

  return { year, label, quip }
}
