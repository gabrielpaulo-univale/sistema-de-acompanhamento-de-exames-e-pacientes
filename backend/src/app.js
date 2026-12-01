const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const env = require("./config/env");

const authRoutes = require("./modules/auth/auth.routes");
const cadastrosExamesRoutes = require("./modules/cadastros-exames/cadastros-exames.routes");
const examesRoutes = require("./modules/exames/exames.routes");
const anexosRoutes = require("./modules/anexos/anexos.routes");
const { autenticar, exigirSenhaTrocada, exigirPerfil, PERFIS } = require("./shared/auth");
const { rotaNaoEncontrada, errorHandler } = require("./shared/errors");
const { ok } = require("./shared/http");

const app = express();

// Atrás de proxy (produção): usa o IP real do visitante, não o do proxy.
if (env.trustProxy) app.set("trust proxy", env.trustProxy);

// Cabeçalhos de segurança (esconde "X-Powered-By: Express", impede a API de ser aberta dentro de iframe, etc.).
app.use(helmet());
// Só o frontend pode chamar a API pelo navegador, e com cookie (credentials) para a sessão.
app.use(cors({ origin: env.frontendUrl, credentials: true }));
// O upload de PDF tem um limite próprio e não usa o parser JSON.
app.use(express.json({ limit: "100kb", inflate: false }));
app.use(cookieParser());

app.get("/api/health", (req, res) => ok(res, { status: "ok" }));

// Públicas: login, renovar sessão, sair. As demais exigem login e senha já trocada.
app.use("/api/auth", authRoutes);
const admin = express.Router();
admin.get("/status", (req, res) => ok(res, { perfil: req.usuario.perfil }));
admin.use(cadastrosExamesRoutes);
admin.use("/exames", anexosRoutes.admin);
admin.use("/exames", examesRoutes.admin);
app.use("/api/admin", autenticar, exigirSenhaTrocada, exigirPerfil(PERFIS.ADMIN), admin);
app.use("/api/meus-exames", autenticar, exigirSenhaTrocada, exigirPerfil(PERFIS.USUARIO), anexosRoutes.meusExames, examesRoutes.meusExames);
app.use("/api/anexos", autenticar, exigirSenhaTrocada, exigirPerfil(PERFIS.ADMIN, PERFIS.USUARIO), anexosRoutes.arquivos);

app.use(rotaNaoEncontrada);
app.use(errorHandler);

module.exports = app;
