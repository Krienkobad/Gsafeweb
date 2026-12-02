const path = require('path');

const root = path.resolve(__dirname, '..', '..');
const projectRoot = path.resolve(root, '..');

module.exports = {
  port: Number(process.env.PORT) || 3001,
  paths: {
    public: path.join(projectRoot, 'frontend', 'public'),
    index: path.join(projectRoot, 'frontend', 'index.html'),
    frontendDist: path.join(projectRoot, 'frontend', 'dist'),
  },
  staticMaxAge: '1h',
};
