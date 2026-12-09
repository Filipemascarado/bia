## Projeto base para o evento Imersão AWS & IA que irei realizar.

### Período do evento: 19/09 e 20/09/2026 (Online e ao Vivo das 9h30 às 17h30)

[>> Página de Inscrição do evento](https://org.imersaoaws.com.br/github/readme)

#### Para rodar as migrations no container ####
```
docker compose exec server bash -c 'npx sequelize db:migrate'
```


#### Subir o ambiente local do zero ####
```
docker compose up -d --build
docker compose exec server bash -c 'npx sequelize db:migrate'
```
Acesse http://localhost:3001. O front-end local já é compilado apontando para `http://localhost:3001` (build arg `VITE_API_URL` no `compose.yml`).

Os dados ficam no volume `bia_db` e sobrevivem a `docker compose down` e `up -d`.
**Não use `docker compose down -v`** (nem `docker volume prune`): isso apaga o volume e os dados.
