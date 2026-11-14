# BarberTech – Sistema Integrado de Gestão para Barbearias

**Projeto Integrado Multidisciplinar (PIM IV)**  
**Curso:** Análise e Desenvolvimento de Sistemas – UNIP  
**Ano:** 2026

---

## 1. Sobre o projeto

O **BarberTech** é um sistema desenvolvido com o objetivo de modernizar e facilitar o gerenciamento de uma barbearia.

O projeto integra três módulos: um aplicativo mobile para os clientes, um painel administrativo web e uma API responsável pela comunicação entre as aplicações e o banco de dados.

A solução permite que os clientes realizem e acompanhem seus agendamentos pelo celular, enquanto os administradores podem visualizar e gerenciar os agendamentos por meio de um dashboard.

O BarberTech foi desenvolvido como continuidade do projeto acadêmico iniciado no PIM III, evoluindo de uma aplicação web administrativa para uma solução integrada com aplicativo mobile, API e banco de dados compartilhado.

## 2. Funcionalidades do sistema

### Aplicativo mobile – Cliente

Desenvolvido para permitir que os clientes utilizem os serviços da barbearia pelo celular.

Principais funcionalidades:

- Cadastro de clientes.
- Login de usuários.
- Visualização e seleção de serviços.
- Seleção de profissionais.
- Escolha de data e horário.
- Realização de agendamentos.
- Consulta dos próprios agendamentos.
- Cancelamento de agendamentos.

### Dashboard administrativo

Painel web desenvolvido para facilitar o acompanhamento e o gerenciamento da barbearia.

Principais funcionalidades:

- Login administrativo.
- Visualização de todos os agendamentos.
- Identificação dos clientes.
- Consulta dos serviços agendados.
- Identificação dos profissionais responsáveis.
- Pesquisa de agendamentos por cliente.
- Cancelamento de agendamentos.
- Indicadores de quantidade de agendamentos.
- Identificação dos serviços mais solicitados.
- Identificação do profissional com mais agendamentos.

### API Backend

A API é responsável pela comunicação entre o aplicativo mobile, o dashboard administrativo e o banco de dados.

Suas responsabilidades incluem:

- Receber as requisições das aplicações.
- Processar operações relacionadas aos agendamentos.
- Consultar e inserir informações no banco de dados.
- Realizar a autenticação administrativa.
- Retornar respostas para as aplicações.

## 3. Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| React Native | Desenvolvimento do aplicativo mobile |
| Expo | Execução e desenvolvimento do aplicativo |
| React | Desenvolvimento do dashboard |
| Vite | Ambiente de desenvolvimento web |
| Node.js | Ambiente de execução do backend |
| Express | Criação da API |
| Axios | Comunicação HTTP entre as aplicações e a API |
| Microsoft SQL Server | Banco de dados |
| JavaScript | Linguagem de programação |
| CSS | Estilização das interfaces |
| Git e GitHub | Versionamento e armazenamento do código |

## 4. Estrutura do projeto

O projeto está organizado em três diretórios principais:

```text
BarberTech-PIM-IV/
│
├── barbearia-api/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── barbearia-app/
│   ├── app/
│   ├── assets/
│   ├── package.json
│   └── ...
│
├── barbearia-admin/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

**Observação:** a estrutura interna pode variar conforme a organização dos arquivos de cada módulo. O arquivo `.env` é local e não deve ser enviado ao GitHub.

## 5. Requisitos para executar o projeto

Antes de iniciar, é necessário instalar:

- Node.js e npm.
- Git.
- Microsoft SQL Server.
- SQL Server Management Studio (SSMS).
- Expo Go no celular, caso queira testar o aplicativo em um dispositivo físico.

Downloads:

- Node.js: https://nodejs.org/
- Git: https://git-scm.com/
- SQL Server: https://www.microsoft.com/sql-server
- SQL Server Management Studio: https://learn.microsoft.com/sql/ssms/download-sql-server-management-studio-ssms

Para conferir se o Node.js e o npm estão instalados, execute no terminal:

```bash
node -v
npm -v
```

## 6. Como baixar o projeto

Para obter uma cópia do repositório, abra o terminal e execute:

```bash
git clone https://github.com/LuizHenriquePereiraa/BarberTech-PIM-IV.git
```

Entre na pasta:

```bash
cd BarberTech-PIM-IV
```

## 7. Configuração do banco de dados

O BarberTech utiliza o Microsoft SQL Server como sistema gerenciador de banco de dados.

O banco utilizado pelo projeto possui o nome:

```text
BarbeariaERP
```

### Passos para configurar

1. Abra o SQL Server Management Studio.
2. Conecte-se à instância do SQL Server.
3. Crie ou restaure o banco de dados `BarbeariaERP`.
4. Garanta que as tabelas e colunas utilizadas pela aplicação estejam criadas.
5. Configure as credenciais de conexão no arquivo `.env` da API.

**Importante:** caso o projeto não tenha um script SQL de criação das tabelas, será necessário utilizar a estrutura já existente do banco ou preparar um script de inicialização antes de executar em outro computador.

## 8. Configuração da API

Abra um terminal na pasta:

```bash
cd barbearia-api
```

Instale as dependências:

```bash
npm install
```

Configure o arquivo `.env` de acordo com as variáveis utilizadas pelo arquivo de conexão do banco e pelo código da API.

As configurações devem incluir os dados necessários para:

- Usuário do SQL Server.
- Senha do SQL Server.
- Servidor ou instância do banco.
- Nome do banco de dados.
- Chave secreta utilizada na autenticação JWT.
- Porta da API, caso configurável.

Não compartilhe o arquivo `.env` e não publique senhas ou tokens no GitHub.

### Iniciar a API

Execute:

```bash
node server.js
```

A API deverá iniciar na porta configurada no projeto. No ambiente utilizado durante o desenvolvimento, a porta foi `3000`.

Endereço local:

```text
http://localhost:3000
```

Mantenha esse terminal aberto enquanto estiver utilizando o sistema.

## 9. Configuração do dashboard administrativo

Abra outro terminal e entre na pasta:

```bash
cd barbearia-admin
```

Instale as dependências:

```bash
npm install
```

Verifique se a configuração da URL da API aponta para o endereço correto do backend.

Inicie o dashboard:

```bash
npm run dev
```

No ambiente de desenvolvimento, o Vite disponibiliza o painel em:

```text
http://localhost:5173
```

Abra esse endereço no navegador para acessar o dashboard administrativo.

## 10. Configuração do aplicativo mobile

Abra outro terminal e entre na pasta:

```bash
cd barbearia-app
```

Instale as dependências:

```bash
npm install
```

Verifique se o endereço configurado no aplicativo aponta para a API em execução.

Para iniciar o Expo:

```bash
npx expo start
```

Após iniciar:

1. O Expo exibirá um QR Code no terminal ou navegador.
2. Abra o aplicativo Expo Go no celular.
3. Leia o QR Code.
4. Aguarde o carregamento do BarberTech.

**Atenção:** se estiver utilizando um celular físico, não utilize `localhost` como endereço da API. Configure o endereço IP local do computador, mantendo o celular e o computador conectados à mesma rede Wi-Fi. A porta da API deve estar acessível na rede.

## 11. Ordem correta para executar o sistema

Para que todos os módulos funcionem corretamente, siga esta sequência:

**Primeiro – Banco de dados**

Certifique-se de que o SQL Server está iniciado e que o banco `BarbeariaERP` está disponível.

**Segundo – API**

```bash
cd barbearia-api
node server.js
```

**Terceiro – Dashboard administrativo**

```bash
cd barbearia-admin
npm run dev
```

**Quarto – Aplicativo mobile**

```bash
cd barbearia-app
npx expo start
```

Os três módulos devem permanecer em execução durante os testes.

## 12. Arquitetura do sistema

O BarberTech utiliza uma arquitetura integrada, na qual o aplicativo mobile e o dashboard administrativo compartilham a mesma API.

O funcionamento ocorre da seguinte maneira:

```text
APLICATIVO MOBILE
React Native + Expo
         |
         |
         v
    API BACKEND
  Node.js + Express
         |
         |
         v
    SQL SERVER
   BarbeariaERP
         ^
         |
         |
DASHBOARD ADMINISTRATIVO
       React + Vite
```

O aplicativo mobile e o dashboard enviam requisições para a API. O backend processa essas solicitações e realiza as operações necessárias no banco de dados, permitindo que as aplicações trabalhem com as informações compartilhadas.

## 13. Segurança e boas práticas

Durante a organização e publicação do projeto, devem ser observados alguns cuidados:

- Não publicar senhas do banco de dados.
- Não compartilhar arquivos `.env`.
- Não publicar tokens de autenticação.
- Utilizar dados fictícios nos testes e nas demonstrações.
- Manter as dependências organizadas por módulo.
- Não enviar a pasta `node_modules` para o GitHub.
- Evitar armazenar credenciais diretamente no código-fonte.

## 14. Objetivo acadêmico

O desenvolvimento do BarberTech proporcionou a aplicação prática de conhecimentos relacionados ao desenvolvimento mobile, desenvolvimento web, programação backend, integração de sistemas, banco de dados e arquitetura de software.

O projeto demonstra como diferentes tecnologias podem trabalhar em conjunto para solucionar necessidades de uma organização, contribuindo para a modernização dos processos de atendimento e gerenciamento de uma barbearia.

## 15. Autor e repositório

**Projeto:** BarberTech – Sistema Integrado de Gestão para Barbearias

**Instituição:** Universidade Paulista (UNIP)

**Curso:** Análise e Desenvolvimento de Sistemas

**Ano:** 2026

**GitHub:**  
https://github.com/LuizHenriquePereiraa/BarberTech-PIM-IV

---

**BarberTech – Tecnologia, organização e inovação para barbearias.**