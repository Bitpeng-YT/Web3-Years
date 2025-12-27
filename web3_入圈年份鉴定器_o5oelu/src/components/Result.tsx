import { CheckCircle } from 'lucide-react'

export default function Result({
  year,
  label,
  quip,
}: {
  year: number
  label: string
  quip: string
}) {
  return (
    <div className="text-center space-y-4">
      <CheckCircle size={64} className="mx-auto text-green-500" />
      <h2 className="text-3xl font-bold text-gray-900">
        你大概是{year}年入圈的
      </h2>
      <p className="text-xl text-indigo-600">{label}</p>
      <p className="text-lg text-gray-700 italic">{quip}</p>
    </div>
  )
}
