# MVP Recharts - React + Tailwind CSS

Demonstração dos 15 principais componentes do Recharts com filtro interativo.

## 🚀 Como executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar em modo desenvolvimento
```bash
npm run dev
```

Aplicação disponível em: `http://localhost:5173`

### 3. Build para produção
```bash
npm run build
```

## 📦 Tecnologias

- **React 18** - Biblioteca para interfaces de usuário
- **Recharts 2.12** - Biblioteca de gráficos composable
- **Tailwind CSS** - Framework CSS utilitário
- **Vite** - Build tool moderna e rápida

## 📊 15 Componentes Recharts

### Gráficos (8):
1. **LineChart** - Gráfico de linhas
2. **BarChart** - Gráfico de barras
3. **AreaChart** - Gráfico de área
4. **PieChart / Pie** - Gráfico de pizza
5. **ComposedChart** - Gráfico composto (combina múltiplos tipos)
6. **ScatterChart** - Gráfico de dispersão
7. **RadarChart** - Gráfico de radar
8. **Treemap** - Mapa de árvore

### Componentes Auxiliares (7):
9. **XAxis** - Eixo X
10. **YAxis** - Eixo Y
11. **CartesianGrid** - Grade cartesiana
12. **Tooltip** - Tooltip interativo
13. **Legend** - Legenda
14. **ResponsiveContainer** - Container responsivo
15. **Brush** - Controle de zoom/navegação

## 📁 Estrutura

```
mvp-react-tailwind/
├── src/
│   ├── components/
│   │   ├── Charts.jsx         # Todos os gráficos Recharts
│   │   ├── ChartFilter.jsx    # Filtro de gráficos
│   │   └── AdminPanel.jsx     # Painel para editar dados
│   ├── data/
│   │   └── mockData.js        # Dados mock iniciais
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## ✨ Características

- 8 tipos de gráficos diferentes com Recharts
- Filtro interativo para visualizar gráficos individualmente
- **Painel Admin** para editar dados em tempo real
- **Gerenciamento local** - dados armazenados no estado do React
- Atualização instantânea dos gráficos após edição
- Botão "Resetar" para voltar aos dados originais
- **Ao dar F5 os dados voltam ao padrão** (não usa backend/banco)
- Interface moderna e responsiva
- Layout em grid (2 colunas em telas grandes)
- Todos os 15 componentes principais do Recharts

## 💡 Como usar o Painel Admin

1. Clique no botão "📊 Painel Admin" no canto inferior direito
2. Escolha a aba de dados que deseja editar (Vendas ou Pizza)
3. Modifique os valores nos campos
4. Clique em "Salvar Alterações"
5. Os gráficos serão atualizados instantaneamente!
6. Use "Resetar Tudo" para voltar aos dados iniciais
7. **Ao atualizar a página (F5), os dados voltam ao padrão**

## 📋 Estrutura dos Dados

### Aba "Dados de Vendas"
**Alimenta 6 gráficos**: LineChart, BarChart, AreaChart, ComposedChart, ScatterChart, RadarChart

Cada linha representa um mês com os seguintes campos:

| Campo | Descrição | Exemplo |
|-------|-----------|---------|
| **Mês** | Nome do mês | Jan, Fev, Mar |
| **Vendas** | Valor total de vendas do mês | 4000 |
| **Lucro** | Lucro obtido no mês | 2400 |
| **Despesas** | Custos do mês | 1600 |
| **Usuários** | Quantidade de clientes | 240 |

**Como os dados aparecem nos gráficos:**
- **LineChart**: Mostra linhas de Vendas e Lucro ao longo dos meses
- **BarChart**: Barras comparativas de Vendas e Lucro
- **AreaChart**: Áreas empilhadas de Vendas e Lucro
- **ComposedChart**: Combina Despesas (barras) + Vendas (linha) + Lucro (área) com Brush para navegação
- **ScatterChart**: Pontos plotando Vendas vs Lucro (correlação)
- **RadarChart**: Vendas e Lucro em formato radial (valores normalizados)

### Aba "Dados do Pizza"
**Alimenta 2 gráficos**: PieChart, Treemap

Cada linha representa um produto:

| Campo | Descrição | Exemplo |
|-------|-----------|---------|
| **Nome do Produto** | Identificação do item | Produto A, Produto B |
| **Valor** | Unidades/Volume vendido | 400, 300 |

**Como os dados aparecem nos gráficos:**
- **PieChart**: Fatias proporcionais ao valor de cada produto
- **Treemap**: Retângulos com tamanho proporcional ao valor

**Exemplo prático**:
- Produto A: 400 = 33% do gráfico de pizza
- Produto B: 300 = 25% do gráfico de pizza
- Total: 1200 unidades

## 🔄 Gerenciamento de Dados

- **Armazenamento**: Estado local do React (useState)
- **Persistência**: Nenhuma - dados resetam ao recarregar (F5)
- **Backend**: Não utiliza
- **Banco de dados**: Não utiliza
- **Ideal para**: Demonstrações, apresentações, prototipagem

## 🎯 Casos de Uso

Este projeto é perfeito para:
- ✅ Demonstrações interativas de gráficos Recharts
- ✅ Apresentações com dados editáveis ao vivo
- ✅ Aprendizado de React + Recharts + Tailwind
- ✅ Base para dashboards mais complexos
- ✅ Prototipagem rápida de visualizações

Pronto para sua apresentação! 🎉
