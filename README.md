# GitHub User Search Solution - DevChallenges

Esta é uma solução para o desafio de busca de usuários do GitHub da plataforma [devchallenges.io](https://devchallenges.io/challenge/github-profile). O projeto permite explorar perfis de desenvolvedores utilizando a API oficial do GitHub, focando em performance e experiência do usuário.

*This is a solution to the GitHub User Search challenge from [devchallenges.io](https://devchallenges.io/challenge/github-profile). The project allows exploring developer profiles using the official GitHub API, focusing on performance and user experience.*

## Sumário | *Table of contents*

- [Visão Geral | *Overview*](#visão-geral--overview)
  - [O desafio | *The challenge*](#o-desafio--the-challenge)
  - [Capturas de Tela | *Screenshots*](#capturas-de-tela--screenshots)
  - [Links](#links)
- [Instalação | *Installation*](#instalação--installation)
- [Meu processo | *My process*](#meu-processo--my-process)
  - [Tecnologias utilizadas | *Built with*](#tecnologias-utilizadas--built-with)
  - [O que eu aprendi | *What I learned*](#o-que-eu-aprendi--what-i-learned)
- [Configuração de API | *API Configuration*](#configuração-de-api--api-configuration)
- [Autor | *Author*](#autor--author)

## Visão Geral | *Overview*

### O desafio | *The challenge*

Os usuários devem ser capazes de:

- Pesquisar usuários do GitHub em tempo real com sugestões (Autocomplete).
- Visualizar detalhes como Nome, Bio, Avatar e data de atualização.
- Ver o tempo relativo da última atualização (ex: "updated 4 days ago").
- Receber alertas amigáveis caso o limite de requisições da API seja atingido.
- Navegar em uma interface responsiva e otimizada.

*Users should be able to:*

- *Search GitHub users in real-time with suggestions (Autocomplete).*
- *View details such as Name, Bio, Avatar, and update date.*
- *See relative time of the last update (e.g., "updated 4 days ago").*
- *Receive friendly alerts if the API rate limit is reached.*
- *Navigate a responsive and optimized interface.*

### Capturas de Tela | *Screenshots*

![Captura de tela em desktop | Screenshot in desktop](/public/screenshots/screenshot_desktop.jpeg)

Captura de tela em desktop | *Screenshot in desktop*

---

![Captura de tela em tablet | Screenshot in tablet](/public/screenshots/screenshot_tablet.jpeg)

Captura de tela em tablet | *Screenshot in tablet*

---

![Captura de tela em dispositivo móvel | Screenshot in mobile](/public/screenshots/screenshot_mobile.jpeg)

Captura de tela em dispositivo móvel | *Screenshot in mobile*

---

### Links

- URL da solução | Solution URL: [https://github.com/giullianoth/GitHubProfile-NextJS-DevChallenges](https://github.com/giullianoth/GitHubProfile-NextJS-DevChallenges)
- URL do site ativo | Live Site URL: [https://github-profile-next-kappa.vercel.app/](https://github-profile-next-kappa.vercel.app/)

## Instalação | *Installation*

1. **Clone o repositório | _Clone the repository:_**

```bash
git clone https://github.com/giullianoth/GitHubProfile-DevChallenges
```

2. **Instale as dependências | _Install dependencies:_**

```bash
npm install
```

3. **Configure as variáveis de ambiente:** Crie um arquivo ```.env.local``` na raiz do projeto e adicione seu Token do GitHub | *__Set up environment variables:__ Create a ```.env.local``` file in the project root and add your GitHub Token*

```
NEXT_PUBLIC_GITHUB_TOKEN=seu_token_aqui
```

```
NEXT_PUBLIC_GITHUB_TOKEN=your_token_here
```

4. Inicie o projeto | *Start the project:*

```bash
npm run dev
```

## Meu processo | *My process*

### Tecnologias utilizadas | *Built with*

- [**Next.js 15**](https://nextjs.org/) - App Router & Server/Client Components.
- [**React 19**](https://react.dev/) - Utilizando o novo React Compiler para memorização automática. | *Using the new React Compiler for automatic memorization.*
- [**TypeScript**](https://www.typescriptlang.org/) - Interfaces para tipagem da API | *API typing interfaces*
- [**GitHub REST API**](https://docs.github.com/en/rest) - Consumo de dados reais | *Actual data usage*
- [**Axios**](https://axios-http.com/) - Instâncias personalizadas e gerenciamento global de requisições. | *Custom instances and global request management.*
- **CSS Modules** - Estilização isolada e escalável | *Isolated and scalable styling*
- **Debounce Logic** - Otimização de chamadas de rede | *Network call optimization*

### O que eu aprendi | *What I learned*

1. **Consumo Profissional de APIs com Axios:** Implementei uma instância centralizada do Axios para gerenciar cabeçalhos e URLs base de forma global. Aprendi a lidar com o comportamento assíncrono combinando buscas de listas e detalhes individuais via ```Promise.all```, utilizando os interceptadores naturais da biblioteca para um tratamento de erros mais robusto.

2. **Gerenciamento de Rate Limits:** Implementei um sistema de tratamento de erro HTTP 403 para informar o usuário quando o limite de requisições do GitHub expira, garantindo que o app não "quebre" silenciosamente.

3. **Lógica de Tempo Relativo:** Desenvolvi uma função personalizada para calcular a diferença entre datas e exibir formatos humanos (segundos, minutos, horas ou dias), evitando dependências externas pesadas.

4. **Migração para Next.js 15:** Aprendi a estruturar uma aplicação usando o App Router e a importância da diretiva ```"use client"``` em componentes interativos, equilibrando a renderização no servidor e no cliente.

5. **Otimização com React Compiler:** Compreendi como o novo compilador do React 19 reduz a necessidade de ```useMemo``` e ```useCallback``` manuais, embora tenha aprendido que em Custom Hooks a estabilidade referencial (via ```useCallback```) ainda é crucial para evitar loops em ```useEffect```.

6. **Gerenciamento de Imagens e Fontes:** Implementei o componente ```<Image />``` do Next.js para evitar Layout Shift e otimizar o carregamento de avatares externos do GitHub, além de configurar fontes locais via ```next/font```.

---

1. *__Professional API Consumption with Axios:__ I implemented a centralized instance of Axios to manage headers and base URLs globally. I learned to handle asynchronous behavior by combining list and individual detail fetches via ```Promise.all```, using the library's native interceptors for more robust error handling.*

2. *__Rate Limit Management:__ I implemented an HTTP 403 error handling system to inform the user when the GitHub request limit expires, ensuring that the app doesn't "break" silently.*

3. *__Relative Time Logic:__ I developed a custom function to calculate the difference between dates and display human-readable formats (seconds, minutes, hours, or days), avoiding heavy external dependencies.*

4. *__Migrating to Next.js 15:__ I learned how to structure an application using App Router and the importance of the ```"use client"``` directive in interactive components, balancing server-side and client-side rendering.*

5. *__Optimization with React Compiler:__ I understood how the new React 19 compiler reduces the need for manual ```useMemo``` and ```useCallback```, although I learned that in Custom Hooks, referential stability (via ```useCallback```) is still crucial to avoid loops in ```useEffect```.*

6. *__Image and Font Management:__ I implemented the ```<Image />``` component from Next.js to avoid Layout Shift and optimize the loading of external avatars from GitHub, as well as configure local fonts via ```next/font```.*

```typescript
// Exemplo da lógica de tempo relativo que implementei
// Example of the relative time logic I implemented
const diffInDays = Math.floor(diffInHours / 24);
return `${diffInDays} ${diffInDays === 1 ? 'day' : 'days'}`;
```

```typescript
// Exemplo de configuração da instância Axios com Next.js
// Example of Axios instance configuration with Next.js
const api = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GITHUB_TOKEN}`
  }
});
```

## Configuração de API | *API Configuration*

Este projeto utiliza um **Personal Access Token (Classic)** para elevar o limite de requisições de 60 para 5.000 por hora. O token foi configurado com escopos nulos (apenas acesso público) seguindo o princípio do privilégio mínimo para maior segurança.

*This project uses a **Personal Access Token (Classic)** to increase the rate limit from 60 to 5,000 requests per hour. The token was configured with zero scopes (public access only) following the principle of least privilege for better security.*

## Autor | *Author*

Feito com :heart: por este cara sonhador:

*Made with :heart: by this dreamy guy:*

| <img src="https://avatars.githubusercontent.com/u/106249494?v=4" width="100px" style="border-radius: 50%"> **Giulliano Guimarães** |
| --- |
|[![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat&logo=github&logoColor=white)](https://github.com/giullianoth) [![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=flat&logo=instagram&logoColor=white)](https://www.instagram.com/giullianoth/) [![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/giullianoth/) [![GMail](https://img.shields.io/badge/Gmail-D14836?style=flat&logo=gmail&logoColor=white)](mailto:llthguimaraes@gmail.com) |
