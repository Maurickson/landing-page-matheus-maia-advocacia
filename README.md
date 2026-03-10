# Matheus Maia Advocacia - Landing Page

Uma Landing Page de alto padrão desenvolvida em React + Vite para o escritório "Matheus Maia Advocacia". Focada em transmitir elegância, estabilidade e confiança, a página utiliza uma paleta de cores premium (Preto, Off-white e Dourado) e animações baseadas no scroll do usuário para criar uma experiência sofisticada e interativa.

## 🚀 Tecnologias Integradas

- **React:** Biblioteca base para a construção das interfaces.
- **Vite:** Build tool ultrarrápida para o frontend.
- **GSAP (ScrollTrigger):** Utilizado para sincronizar uma sequência de 35 imagens no `<canvas>` de acordo com o nível da rolagem da tela na Hero Section, junto ao desvanecimento (fade-in/fade-out) dos textos.
- **Lenis (@studio-freight/lenis):** Proporciona um "Smooth Scroll" (rolagem suave) nativa e fluida garantindo uma sensação muito mais premium ao navegar.
- **Lucide-React:** Ícones minimalistas para as seções de Atuação e Depoimentos.

## 📁 Estrutura de Destaques

1. **HeroSequence**: Animação central (100vh) contendo uma tag `<canvas>` com carregamento prévio de 35 quadros de imagem sincronizados via ScrollTrigger.
2. **Sobre (O Seu Porto Seguro)**: Seção detalhando a filosofia do escritório e áreas de atuação.
3. **Testimonials**: Grid de depoimentos (Prova Social) de clientes reais do escritório.
4. **FloatingWhatsApp**: Botão fixo com redirecionamento para o contato profissional.

## 🛠️ Como Executar Localmente

### Pré-requisitos
- Ter o **Node.js** (v16 ou superior) instalado em sua máquina.

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/Maurickson/landing-page-matheus-maia-advocacia.git
```
2. Acesse a pasta do projeto:
```bash
cd landing-page-matheus-maia-advocacia
```
3. Instale as dependências:
```bash
npm install
```
4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

Abra o seu navegador em `http://localhost:5173/` para visualizar a aplicação localmente.

## 🤝 Contribuições
Sinta-se à vontade para abrir **Issues** relatando eventuais bugs ou submeter **Pull Requests**. Sugestões de melhorias nas animações e responsividade são sempre bem-vindas!
