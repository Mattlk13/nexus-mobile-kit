// Validate evidence supplied by a simulator runner; no device or paid cloud connection.
const required=['launch','navigation','accessibility','offline','permissions'];
export function mobileQaSummary({revision,results}={}){
 if(typeof revision!=='string'||!(/^[a-f0-9]{40}$/.test(revision))||!Array.isArray(results)||results.length>20)throw Error('invalid QA manifest');
 const seen=new Map();
 for(const r of results){
 if(!r||!['ios','android'].includes(r.platform)||!required.includes(r.feature)||!['pass','fail','not-run'].includes(r.status)||typeof r.evidence!=='string'||!/^fixture:[a-z0-9_-]{1,80}$/.test(r.evidence)||seen.has(r.platform+':'+r.feature))throw Error('invalid or duplicate result');
 seen.set(r.platform+':'+r.feature,r.status);
 }
 const missing=[];const failed=[];
 for(const platform of ['ios','android'])for(const feature of required){const k=platform+':'+feature;const v=seen.get(k);if(!v||v==='not-run')missing.push(k);else if(v==='fail')failed.push(k);}
 return {revision,missing,failed,fixtureMatrixComplete:missing.length===0&&failed.length===0,releaseCertified:false};
}
