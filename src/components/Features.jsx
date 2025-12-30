import Card from './Card'

export default function Features() {
  const features = [
    {
      icon: '⚡',
      title: 'Rápido',
      description: 'Construído com Vite para desenvolvimento ultrarrápido'
    },
    {
      icon: '🎨',
      title: 'Estiloso',
      description: 'Tailwind CSS para estilos modernos e responsivos'
    },
    {
      icon: '⚛️',
      title: 'React',
      description: 'Componentes reutilizáveis e interface reativa'
    },
    {
      icon: '📱',
      title: 'Responsivo',
      description: 'Funciona perfeitamente em todos os dispositivos'
    },
    {
      icon: '🚀',
      title: 'Moderno',
      description: 'Tecnologias mais recentes do ecossistema frontend'
    },
    {
      icon: '💡',
      title: 'Simples',
      description: 'Código limpo e fácil de entender'
    }
  ]

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Características
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} {...feature} />
          ))}
        </div>
      </div>
    </div>
  )
}
