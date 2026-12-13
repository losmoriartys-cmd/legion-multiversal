// Cantidad de integrantes publicados: sale de data/roster.json, no de un número escrito a mano.
// Así, sumar o archivar integrantes no obliga a tocar cada prueba.
const { readFileSync } = require('node:fs');
const nodePath = require('node:path');

const roster = JSON.parse(readFileSync(nodePath.join(__dirname, '..', '..', 'data', 'roster.json'), 'utf8'));

module.exports = { ROSTER_COUNT: roster.heroes.length };
