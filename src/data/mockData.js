// Dados iniciais padrão - APENAS 2 arrays compartilhados por todos os gráficos
export const getInitialData = () => ({
  salesData: [
    { month: 'Jan', vendas: 4000, lucro: 2400, despesas: 1600, usuarios: 240 },
    { month: 'Fev', vendas: 3000, lucro: 1398, despesas: 1602, usuarios: 220 },
    { month: 'Mar', vendas: 2000, lucro: 9800, despesas: 1200, usuarios: 290 },
    { month: 'Abr', vendas: 2780, lucro: 3908, despesas: 1872, usuarios: 200 },
    { month: 'Mai', vendas: 1890, lucro: 4800, despesas: 1090, usuarios: 181 },
    { month: 'Jun', vendas: 2390, lucro: 3800, despesas: 1590, usuarios: 250 },
    { month: 'Jul', vendas: 3490, lucro: 4300, despesas: 1190, usuarios: 210 },
  ],
  pieData: [
    { name: 'Produto A', value: 400 },
    { name: 'Produto B', value: 300 },
    { name: 'Produto C', value: 300 },
    { name: 'Produto D', value: 200 },
  ],
});
