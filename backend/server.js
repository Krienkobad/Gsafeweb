const app = require('./src/app');
const { port } = require('./src/config');

function start() {
  app.listen(port, () => console.log(`GSafe chạy tại http://localhost:${port}`));
}

start();
