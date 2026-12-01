// env primeiro: carrega o .env antes de qualquer módulo que leia process.env (B-11).
const env = require("./config/env");
const app = require("./app");
const { testarConexao } = require("./config/db");

async function iniciarServidor() {
  try {
    await testarConexao();
    console.log("Conexão com o MySQL estabelecida com sucesso.");
  } catch (erro) {
    console.error(`Não foi possível conectar ao MySQL (${erro.code || erro.message}).`);
    console.error("Confira DB_HOST, DB_PORT, DB_USER, DB_PASSWORD e DB_NAME em backend/.env.");
    process.exit(1);
  }

  app.listen(env.porta, () => {
    console.log(`API de exames rodando em http://localhost:${env.porta}/api`);
  });
}

iniciarServidor();
