const http = require('http');
const url = require('url');
const students = require('./data');
const { isValidEmail, sendResponse, randomUUID } = require('./utils');

const server = http.createServer((req, res) => {

  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  // routes will go here

});

server.listen(3000, () => {
  console.log('Server running');
});