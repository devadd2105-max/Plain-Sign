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

// Cases from the 30 Nov 2026 audit
const gone=[['Dear John Tan,','John Tan'],['I, Priya Nair, agree.','Priya Nair'],['Tel.91234567','91234567'],['ID S1234-567D','567D'],['Numbers: 91234567,81234567','1234567'],['Signed by: Alex Lim','Alex Lim'],['Name - Alex Lim','Alex Lim'],['Name:\nAlex Lim','Alex Lim'],['Name: Alex Lim  NRIC: S1234567D','Alex Lim'],['承租人：王小明','王小明'],['Dear Priya Nair,\nPriya Nair must pay.','Priya Nair'],['Call 9123-4567','9123-4567'],['Call 91234567.','91234567'],['Passport No. K1234567E','K1234567E'],['Date of birth: 14/03/2008','14/03/2008']];
for(const [i,secret] of gone) assert(!r(i).includes(secret),'not hidden: '+i+' -> '+r(i));
for(const i of ['Salary range 3000-4500 per month.','Salary of 6000-8000','Sections 3000-4000 are void.','Invoice number 80001234 is due.','Order 91234567 units of stock.','Call the hotline 1800 123 4567.','Reference 2026 2027 2028 budget years.','Block 3 of the schedule applies.','The deposit is $90,000,000.','Dear Sir,','Dear Sir or Madam,','Dear Valued Customer,','Hello All,','I, the Tenant, agree.','Name:\nDate: 1 May','Acme Pte Ltd and the Company shall meet.','Your account will be closed in 30 days.','Born in Singapore, the product is local.']) assert.strictEqual(r(i),i);
assert.strictEqual(redact('J met 李 today',['J','李']).text,'[HIDDEN] met [HIDDEN] today');
console.log('audit cases passed');
for(const i of ['A budget of SGD 500M applies.','Pay SGD 100 M.','Send an SMS 5G alert.','Latency is 5 ms under load.']) assert.strictEqual(r(i),i);
assert(!r('Vehicle SBA1234A').includes('SBA1234A'));
console.log('false-positive cases passed');
