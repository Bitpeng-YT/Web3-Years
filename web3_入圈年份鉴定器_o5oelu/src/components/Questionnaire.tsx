import { useState } from 'react'
import { Zap } from 'lucide-react'
import { calculateResult, Result } from '../utils/logic'

export default function Questionnaire({
  onResult,
}: {
  onResult: (res: Result) => void
}) {
  const [channel, setChannel] = useState('')
  const [experiences, setExperiences] = useState<string[]>([])
  const [blackTalk, setBlackTalk] = useState('')

  const handleCheckbox = (exp: string) => {
    setExperiences((prev) =>
      prev.includes(exp) ? prev.filter((e) => e !== exp) : [...prev, exp],
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!channel) return
    const res = calculateResult(channel, experiences, blackTalk)
    onResult(res)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          第一次听说比特币是通过什么渠道？
        </label>
        <select
          value={channel}
          onChange={(e) => setChannel(e.target.value)}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        >
          <option value="" disabled>
            请选择
          </option>
          <option value="朋友圈">朋友圈</option>
          <option value="论坛">论坛</option>
          <option value="书籍">书籍</option>
          <option value="其他">其他</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          有没有经历过以下阶段？
        </label>
        <div className="flex flex-wrap gap-2 mt-1">
          {['NFT', 'DeFi', '铭文', 'AI', '空投'].map((exp) => (
            <label key={exp} className="inline-flex items-center gap-1">
              <input
                type="checkbox"
                checked={experiences.includes(exp)}
                onChange={() => handleCheckbox(exp)}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>{exp}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          常用的 Web3 黑话或行为习惯（可多写）
        </label>
        <textarea
          value={blackTalk}
          onChange={(e) => setBlackTalk(e.target.value)}
          rows={3}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>

      <div className="flex justify-center">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <Zap size={20} />
          开始鉴定
        </button>
      </div>
    </form>
  )
}
