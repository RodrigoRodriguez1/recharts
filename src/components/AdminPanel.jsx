import { useState } from 'react'
import { getInitialData } from '../data/mockData'

export default function AdminPanel({ data, onDataUpdate }) {
  const [activeTab, setActiveTab] = useState('sales')
  const [salesData, setSalesData] = useState(data.salesData)
  const [pieData, setPieData] = useState(data.pieData)
  const [isOpen, setIsOpen] = useState(false)

  const handleSalesUpdate = () => {
    const newData = { ...data, salesData }
    onDataUpdate(newData)
    alert('Dados de vendas atualizados!')
  }

  const handlePieUpdate = () => {
    const newData = { ...data, pieData }
    onDataUpdate(newData)
    alert('Dados do gráfico de pizza atualizados!')
    setIsOpen(false)
  }

  const handleReset = () => {
    if (confirm('Deseja resetar todos os dados? (Os dados voltam ao padrão ao atualizar a página)')) {
      const initialData = getInitialData()
      setSalesData(initialData.salesData)
      setPieData(initialData.pieData)
      onDataUpdate(initialData)
      alert('Dados resetados!')
    }
  }

  const updateSalesField = (index, field, value) => {
    const newData = [...salesData]
    newData[index][field] = field === 'month' ? value : Number(value)
    setSalesData(newData)
  }

  const updatePieField = (index, field, value) => {
    const newData = [...pieData]
    newData[index][field] = field === 'name' ? value : Number(value)
    setPieData(newData)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 bg-purple-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-purple-700 transition duration-300 font-semibold z-50"
      >
        📊 Painel Admin
      </button>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Painel de Administração</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-gray-200 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab('sales')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeTab === 'sales'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Dados de Vendas
            </button>
            <button
              onClick={() => setActiveTab('pie')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeTab === 'pie'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Dados do Pizza
            </button>
            <button
              onClick={handleReset}
              className="ml-auto px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
            >
              Resetar Tudo
            </button>
          </div>

          {activeTab === 'sales' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Editar Dados de Vendas</h3>
              <p className="text-sm text-gray-600 mb-4">
                Esses dados alimentam: LineChart, BarChart, AreaChart, ComposedChart, ScatterChart e RadarChart
              </p>

              {/* Headers */}
              <div className="grid grid-cols-5 gap-2 mb-2 px-3">
                <div className="text-xs font-semibold text-gray-700">Mês</div>
                <div className="text-xs font-semibold text-gray-700">
                  Vendas
                  <div className="text-[10px] font-normal text-gray-500">Valor total de vendas</div>
                </div>
                <div className="text-xs font-semibold text-gray-700">
                  Lucro
                  <div className="text-[10px] font-normal text-gray-500">Lucro obtido</div>
                </div>
                <div className="text-xs font-semibold text-gray-700">
                  Despesas
                  <div className="text-[10px] font-normal text-gray-500">Custos do mês</div>
                </div>
                <div className="text-xs font-semibold text-gray-700">
                  Usuários
                  <div className="text-[10px] font-normal text-gray-500">Quantidade de clientes</div>
                </div>
              </div>

              <div className="space-y-4">
                {salesData.map((item, index) => (
                  <div key={index} className="grid grid-cols-5 gap-2 bg-gray-50 p-3 rounded">
                    <input
                      type="text"
                      value={item.month}
                      onChange={(e) => updateSalesField(index, 'month', e.target.value)}
                      className="px-3 py-2 border rounded"
                      placeholder="Mês"
                    />
                    <input
                      type="number"
                      value={item.vendas}
                      onChange={(e) => updateSalesField(index, 'vendas', e.target.value)}
                      className="px-3 py-2 border rounded"
                      placeholder="Vendas"
                    />
                    <input
                      type="number"
                      value={item.lucro}
                      onChange={(e) => updateSalesField(index, 'lucro', e.target.value)}
                      className="px-3 py-2 border rounded"
                      placeholder="Lucro"
                    />
                    <input
                      type="number"
                      value={item.despesas}
                      onChange={(e) => updateSalesField(index, 'despesas', e.target.value)}
                      className="px-3 py-2 border rounded"
                      placeholder="Despesas"
                    />
                    <input
                      type="number"
                      value={item.usuarios}
                      onChange={(e) => updateSalesField(index, 'usuarios', e.target.value)}
                      className="px-3 py-2 border rounded"
                      placeholder="Usuários"
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={handleSalesUpdate}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Salvar Alterações
              </button>
            </div>
          )}

          {activeTab === 'pie' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Editar Dados do Pizza</h3>
              <p className="text-sm text-gray-600 mb-4">
                Esses dados alimentam: PieChart e Treemap
              </p>

              {/* Headers */}
              <div className="grid grid-cols-2 gap-2 mb-2 px-3">
                <div className="text-xs font-semibold text-gray-700">
                  Nome do Produto
                  <div className="text-[10px] font-normal text-gray-500">Ex: Produto A, Produto B</div>
                </div>
                <div className="text-xs font-semibold text-gray-700">
                  Valor
                  <div className="text-[10px] font-normal text-gray-500">Unidades/Volume vendido</div>
                </div>
              </div>

              <div className="space-y-4">
                {pieData.map((item, index) => (
                  <div key={index} className="grid grid-cols-2 gap-2 bg-gray-50 p-3 rounded">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updatePieField(index, 'name', e.target.value)}
                      className="px-3 py-2 border rounded"
                      placeholder="Nome"
                    />
                    <input
                      type="number"
                      value={item.value}
                      onChange={(e) => updatePieField(index, 'value', e.target.value)}
                      className="px-3 py-2 border rounded"
                      placeholder="Valor"
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={handlePieUpdate}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Salvar Alterações
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
