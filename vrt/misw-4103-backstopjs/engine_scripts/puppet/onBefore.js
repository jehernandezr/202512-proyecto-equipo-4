module.exports = async (page, scenario) => {
  await require('./onReady')(page, scenario);
};