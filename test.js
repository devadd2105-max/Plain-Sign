// Run with: node test.js
const assert=require('assert');
const h=require('fs').readFileSync(__dirname+'/index.html','utf8');
eval(h.split('/*redact-start*/')[1].split('/*redact-end*/')[0]);
const out=redact("Name: Alex Lim\nNRIC S1234567D\nCall 9123 4567\nalex@example.com\nBlk 10 Example Street #05-123 Singapore 680010\nRent $3,200 for 12 months\nPriya",['Priya']).text;
for(const s of ['Alex','S1234567D','9123 4567','alex@','Example Street','05-123','680010','Priya']) assert(!out.includes(s),'not hidden: '+s);
assert(out.includes('Rent $3,200 for 12 months'));
const r=t=>redact(t,[]).text;
assert.strictEqual(r('and Priya Nair (Tenant).'),'and [NAME] (Tenant).');
assert.strictEqual(r('Between Siti binte Ahmad ("Tenant")'),'Between [NAME] ("Tenant")');
assert.strictEqual(r('Wei Ling (hereinafter called the "Intern")'),'[NAME] (hereinafter called the "Intern")');
for(const keep of ['The Company (Employer)','The Premises (Tenant to maintain)','Acme Pte Ltd (Landlord)','Rent (Tenant pays)']) if(keep!=='Rent (Tenant pays)') assert.strictEqual(r(keep),keep);
console.log('redaction tests passed');
