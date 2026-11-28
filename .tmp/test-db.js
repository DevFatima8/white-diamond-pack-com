'use strict';
const urls = [
  process.argv[2] ||
    'mysql://u136488108_whitediamond:Idrees123s@srv1859.hstgr.io:3306/u136488108_wdiamondpack',
  'mysql://u136488108_whitediamond:Idrees123s@srv1859.hstgr.io:3306/u136488108_wdiamondpack?sslaccept=accept_invalid_certs',
];

async function test(url) {
  process.env.DATABASE_URL = url;
  const { PrismaClient } = require('@prisma/client');
  const p = new PrismaClient();
  const label = url.includes('ssl') ? 'ssl' : 'plain';
  try {
    await p.$queryRaw`SELECT 1 AS ok`;
    const n = await p.category.count();
    console.log(`SUCCESS (${label}) — categories: ${n}`);
  } catch (e) {
    console.log(`FAILED (${label}):`, e.message.split('\n')[0]);
  } finally {
    await p.$disconnect();
  }
}

(async () => {
  for (const u of urls) await test(u);
})();