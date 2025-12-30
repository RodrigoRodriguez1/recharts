import { useState } from 'react'

export default function ChartFilter({ onFilterChange }) {
  const [selectedChart, setSelectedChart] = useState('all')

  const charts = [
    { id: 'all', name: 'Todos' },
    { id: 'line', name: 'LineChart' },
    { id: 'bar', name: 'BarChart' },
    { id: 'area', name: 'AreaChart' },
    { id: 'pie', name: 'PieChart' },
    { id: 'composed', name: 'ComposedChart' },
    { id: 'scatter', name: 'ScatterChart' },
    { id: 'radar', name: 'RadarChart' },
    { id: 'treemap', name: 'Treemap' },
  ]

  const handleChange = (chartId) => {
    setSelectedChart(chartId)
    onFilterChange(chartId)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h3 className="text-lg font-semibold mb-4 text-gray-700">Filtrar Gráficos</h3>
      <div className="flex flex-wrap gap-2">
        {charts.map((chart) => (
          <button
            key={chart.id}
            onClick={() => handleChange(chart.id)}
            className={`px-4 py-2 rounded-full font-medium transition duration-300 ${
              selectedChart === chart.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {chart.name}
          </button>
        ))}
      </div>
    </div>
  )
}
