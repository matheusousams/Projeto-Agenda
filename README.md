# Projeto Agenda
----------------------------------------------------------
O projeto trata-se de uma agenda que contém contatos com nome, sobrenome, e-mail, telefone e e-mail. Estes contatos podem ser editados ou excluídos pelo usuário.

Para ter acesso à agenda, o usuário terá que cadastrar o usário com e-mail e senha e depois fazer o login.

**********************************************************

## Tecnologias Usadas
----------------------------------------------------------
### Back-end
- Node.js
- Express
- Mongoose
- MongoDB
- Helmet e CSRF (Autenticação)

### Front-end
- EJS
- Bootstrap

**********************************************************

## Instalação
----------------------------------------------------------
-  Instale as Dependências:

```
npm install
```
---
## Configurar .env
----------------------------------------------------------
- Crie o arquivo .env na raiz do projeto e utilize a configuração abaixo preenchendo com os dados do seu usuário do MongoDB
```
MONGO_URI=mongodb://USUARIO:SENHA@HOST:PORTA/NOME_DO_BANCO?authSource=admin
```
---
## RUN
```
npm start
```
---

## Execução

### Página Inical
- Após executar o servidor e acessar a porta 3000, será exibida a página inicial da agenda

![Página Inicial](public/assets/img/pagina_inicial.png)

### Página de Cadastro e Login de Usuário
- Para acessá-la, deve-se clicar em 'Cadastrar contato' na parte superior e fazer cadastro com e-mail e senha e depois fazer o login

![Página de Cadastro e Login de Usuário](public/assets/img/pagina_cadastro_login.png)

### Página de Cadastro de Contato
- Em seguida, inserir os dados do contato e clicar em salvar

![Página de Cadastro de Contato](public/assets/img/pagina_criar_contato.png)

### Página de Agenda
- Por fim, clicar em 'Agenda' na parte superior para exibir os contatos

![Página de Agenda](public/assets/img/pagina_agenda.png)

### Botões Entrar/Sair
- No canto superior direito há um botão que se alterna entre 'Entrar' (Login) e 'Sair' (Logout)