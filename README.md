# Projeto-InovaWeb
Situação de Aprendizagem: A "InovaWeb" está desenvolvendo um dashboard de administr para gerenciar produtos e vendas de forma dinâmica e responsiva. Criar uma SPA eficiente e com uma interface amigável. SSerá necessário preparar um dashboard capaz de atualizar e exibir informações sem recarregar a pag, integrando APIs p manter os dados atualizados.

div class="dashboard-container": Um contêiner principal para organizar o layout.

aside class="sidebar": A barra lateral de navegação. Usamos data-page nos links para que o JavaScript saiba qual conteúdo carregar.

main class="main-content": A área principal onde o conteúdo dinâmico será exibido.

div id="content-area": Este é o ponto mais importante para a nossa SPA. O JavaScript irá manipular o conteúdo desta div sem recarregar a página.

:root: Define variáveis CSS para cores. Isso torna a personalização futura muito mais fácil.

display: flex: Usado para o dashboard-container para colocar a barra lateral e o conteúdo principal lado a lado.

@media (max-width: 768px): Adiciona responsividade. No mobile, a barra lateral se transforma em uma barra de navegação no topo da tela.

O JavaScript será o responsável por carregar o conteúdo das páginas sem recarregar o navegador. Para isso, vamos criar uma função que lida com o roteamento e a injeção de HTML.
document.addEventListener('DOMContentLoaded', ...): Garante que o script só rode depois que o HTML estiver totalmente carregado.

const pages = {...}: Um objeto que mapeia o nome da página (home, products, sales) para o seu conteúdo HTML.

loadPage(pageName): Esta função é o coração da SPA. Ela pega o HTML da página solicitada e o injeta na contentArea usando innerHTML. Ela também gerencia a classe active nos links.

navLinks.forEach(...): Adiciona um event listener (ouvinte de evento) a cada link da navegação. Quando um link é clicado, ele impede a recarga da página (e.preventDefault()) e chama a função loadPage com o nome da página a ser carregada.

Para integrar uma API e usar a biblioteca Chart.js na sua página de Vendas, você precisará modificar o arquivo index.html e, principalmente, o script.js. Primeiro, adicione o CDN (Content Delivery Network) da Chart.js no final do seu arquivo index.html, logo antes do seu script.js. Isso vai permitir que você use a biblioteca no seu projeto.
Novo conteúdo para a página de vendas: No objeto pages, o conteúdo da página sales agora inclui um elemento <canvas> com o id="salesChart". É neste espaço que o Chart.js irá desenhar o gráfico.

Função fetchSalesData(): Esta é a parte que simula a integração com a API.

Ela retorna uma Promise que, após um pequeno atraso de 1 segundo (setTimeout), resolve com um objeto de dados simulado.

Em um projeto real, você substituiria esta função por um fetch('url-da-sua-api.com/vendas') que retornaria os dados reais.

Função renderSalesChart(): Esta função é async para que possa await a chamada da API simulada.

Ela obtém o contexto 2D do <canvas> e usa o construtor new Chart() para criar o gráfico.

O objeto data é preenchido com os dados retornados pela nossa API simulada (data.labels e data.sales).

O objeto options configura o gráfico para ser responsivo (responsive: true) e personaliza a exibição, como o formato do valor do eixo Y ('R$ ' + value.toLocaleString()).

Integração na função loadPage(): Uma nova condição (if (pageName === 'sales')) foi adicionada. Quando a página de vendas é carregada, a função renderSalesChart() é chamada para buscar os dados e desenhar o gráfico.
