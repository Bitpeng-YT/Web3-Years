import { useState } from 'react'
import Questionnaire from './components/Questionnaire'
import Result from './components/Result'
import { Result as ResultType } from './utils/logic'

export default function App() {
  const [result, setResult] = useState<ResultType | null>(null)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-xl p-8">
        <img
          src="https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1920&q=80"
          alt="Web3 background"
          className="w-full h-48 object-cover rounded-t-xl mb-6"
        />
        {!result ? (
          <Questionnaire onResult={setResult} />
        ) : (
          <Result
            year={result.year}
            label={result.label}
            quip={result.quip}
          />
        )}
      </div>
    </div>
  )
}
