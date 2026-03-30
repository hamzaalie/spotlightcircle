const fs = require('fs');

async function main() {
  const stripeClient = require('stripe')(process.env.STRIPE_SECRET_KEY);
  console.log("Creating Setup");
  const setupProduct = await stripeClient.products.create({ name: 'Spotlight Circles - Setup Fee V2' });
  const setupPrice = await stripeClient.prices.create({ product: setupProduct.id, unit_amount: 995, currency: 'usd' });

  console.log("Creating Monthly");
  const monthlyProduct = await stripeClient.products.create({ name: 'Spotlight Circles - Monthly V2' });
  const monthlyPrice = await stripeClient.prices.create({ product: monthlyProduct.id, unit_amount: 995, currency: 'usd', recurring: { interval: 'month' } });

  console.log("Creating Annual");
  const annualProduct = await stripeClient.products.create({ name: 'Spotlight Circles - Annual V2' });
  const annualPrice = await stripeClient.prices.create({ product: annualProduct.id, unit_amount: 9995, currency: 'usd', recurring: { interval: 'year' } });

  let env = fs.readFileSync('.env', 'utf8');
  env = env.replace(/STRIPE_SETUP_FEE_PRICE_ID=.*/, `STRIPE_SETUP_FEE_PRICE_ID=${setupPrice.id}`);
  env = env.replace(/STRIPE_MONTHLY_PRICE_ID=.*/, `STRIPE_MONTHLY_PRICE_ID=${monthlyPrice.id}`);
  env = env.replace(/STRIPE_ANNUAL_PRICE_ID=.*/, `STRIPE_ANNUAL_PRICE_ID=${annualPrice.id}`);
  fs.writeFileSync('.env', env);
  
  console.log("Done");
}

main().catch(console.error);
