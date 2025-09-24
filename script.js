document.addEventListener('DOMContentLoaded', () => {
    const contentArea = document.getElementById('content-area');
    const navLinks = document.querySelectorAll('.sidebar nav a');

    // Mapeamento das páginas e seus conteúdos HTML
    const pages = {
        home: `
            <h2>Página Inicial</h2>
            <p>Seja bem-vindo(a) ao seu dashboard. Aqui você terá uma visão geral das suas vendas e produtos.</p>
            <div class="card-container">
                <div class="card"><h3>Total de Vendas</h3><p>R$ 150.000</p></div>
                <div class="card"><h3>Produtos Ativos</h3><p>250</p></div>
            </div>
        `,
        products: `
            <h2>Gerenciamento de Produtos</h2>
            <p>Lista e gerencie todos os produtos disponíveis na sua loja.</p>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome do Produto</th>
                        <th>Preço</th>
                        <th>Estoque</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>001</td>
                        <td>Smartwatch X1</td>
                        <td>R$ 500,00</td>
                        <td>120</td>
                    </tr>
                    <tr>
                        <td>002</td>
                        <td>Fone Bluetooth</td>
                        <td>R$ 150,00</td>
                        <td>300</td>
                    </tr>
                    <tr>
                        <td>003</td>
                        <td>Celular Samsung A16</td>
                        <td>R$ 1278,63</td>
                        <td>25</td>
                    </tr>
                    <tr>
                        <td>005</td>
                        <td>Camera Instax Mini</td>
                        <td>R$ 459,00</td>
                        <td>200</td>
                    </tr>
                    <tr>
                        <td>006</td>
                        <td>Echo Spot com Alexa</td>
                        <td>R$ 549,00</td>
                        <td>98</td>
                    </tr>
                    <tr>
                        <td>007</td>
                        <td>Fone JBL sem fio</td>
                        <td>R$ 259,00</td>
                        <td>125</td>
                    </tr>
                    <tr>
                        <td>008</td>
                        <td>Galaxy Tab Grafite</td>
                        <td>R$ 1998,00</td>
                        <td>65</td>
                    </tr>
                    <tr>
                        <td>009</td>
                        <td>Filme Instax Mini</td>
                        <td>R$ 104,98</td>
                        <td>96</td>
                    </tr>
                    <tr>
                        <td>010</td>
                        <td>Drone 4D-V33 com LED</td>
                        <td>R$ 652,44,00</td>
                        <td>10</td>
                    </tr>
                </tbody>
            </table>
        `,
          sales: `
            <h2>Relatórios de Vendas</h2>
            <p>Acompanhe o desempenho de vendas por período.</p>
            <div class="chart-container">
                <canvas id="salesChart"></canvas>
            </div>
        `
    };

    // Função para simular a chamada de uma API de vendas
    function fetchSalesData() {
        return new Promise(resolve => {
            // Simulando um atraso de 1 segundo para a requisição da API
            setTimeout(() => {
                const data = {
                    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                    sales: [12000, 19000, 3000, 5000, 2000, 30000]
                };
                resolve(data);
            }, 1000); // 1000ms = 1s
        });
    }

    // Função para renderizar o gráfico na página de vendas
    async function renderSalesChart() {
        const data = await fetchSalesData();
        const ctx = document.getElementById('salesChart').getContext('2d');

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Vendas Mensais (R$)',
                    data: data.sales,
                    borderColor: 'var(--ciano)',
                    backgroundColor: 'rgba(75, 242, 242, 0.2)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'R$ ' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    // Função para carregar o conteúdo da página
    function loadPage(pageName) {
        // Encontra o HTML correspondente no objeto 'pages'
        const htmlContent = pages[pageName] || pages['home'];
        contentArea.innerHTML = htmlContent;

        // Atualiza a classe 'active' nos links de navegação
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageName) {
                link.classList.add('active');
            }
        });

        // Se a página for "sales", renderiza o gráfico
        if (pageName === 'sales') {
            renderSalesChart();
        }
    }

    // Adiciona evento de clique em cada link da navegação
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageName = e.target.dataset.page;
            loadPage(pageName);
        });
    });

    // Carrega a página inicial ao carregar a aplicação
    loadPage('home');
});