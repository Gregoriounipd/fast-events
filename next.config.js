module.exports = {
  async rewrites() {
    return [{ source: '/ordini', destination: '/ordini/index.html' }];
  },
};