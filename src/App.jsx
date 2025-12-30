import { useState } from 'react'
import ChartFilter from './components/ChartFilter'
import AdminPanel from './components/AdminPanel'
import {
  ChartLineExample,
  ChartBarExample,
  ChartAreaExample,
  ChartPieExample,
  ChartComposedExample,
  ChartScatterExample,
  ChartRadarExample,
  ChartTreemapExample,
} from './components/Charts'
import { getInitialData } from './data/mockData'

function App() {
  const [filter, setFilter] = useState('all')
  const [data, setData] = useState(getInitialData())

  const handleDataUpdate = (newData) => {
    setData(newData)
  }

  const charts = {
    line: <ChartLineExample data={data} />,
    bar: <ChartBarExample data={data} />,
    area: <ChartAreaExample data={data} />,
    pie: <ChartPieExample data={data} />,
    composed: <ChartComposedExample data={data} />,
    scatter: <ChartScatterExample data={data} />,
    radar: <ChartRadarExample data={data} />,
    treemap: <ChartTreemapExample data={data} />,
  }

  const filteredCharts = filter === 'all'
    ? Object.entries(charts)
    : [[filter, charts[filter]]]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Recharts - 15 Componentes Principais</h1>
          <p className="text-lg opacity-90">
            LineChart • BarChart • AreaChart • PieChart • ComposedChart • ScatterChart • RadarChart • Treemap
          </p>
          <p className="text-sm opacity-75 mt-2">
            + XAxis • YAxis • CartesianGrid • Tooltip • Legend • ResponsiveContainer • Brush
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <ChartFilter onFilterChange={setFilter} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCharts.map(([key, chart]) => (
            <div key={key}>{chart}</div>
          ))}
        </div>
      </div>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            MVP Recharts com React + Tailwind CSS
          </p>
        </div>
      </footer>

      <AdminPanel data={data} onDataUpdate={handleDataUpdate} />
    </div>
  )
}

export default App
