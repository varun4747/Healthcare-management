const jsonServer = require("json-server");
const auth = require("json-server-auth");
const cors = require("cors");

// Create server
const app = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

app.use(cors());
app.use(middlewares);

// Bind db
app.db = router.db;

// Override JWT expiry (default: "1h")
auth.config = {
  secret: "my-super-secret-key",   // your secret
  expiresIn: "24h"                 // increase to 24 hours
};

// Mount auth & router
app.use(auth);
app.use(router);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 JSON Server with Auth running at http://localhost:${PORT}`);
});