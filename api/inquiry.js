// Vercel Node function. Only server-side configuration can enable delivery.
const {createHash}=require('node:crypto');
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({sent:false})}
 const data=req.body;
 if(!data||typeof data!=='object'||Array.isArray(data)||data.website)return res.status(400).json({sent:false});
 const fields={name:120,email:254,goal:4000,service:80,industry:120,company:180,reference:500,timeline:80,budget:80,project:120};
 const clean={};
 for(const [key,max] of Object.entries(fields)){const value=data[key]??'';if(typeof value!=='string'||value.length>max)return res.status(422).json({sent:false});clean[key]=value.trim()}
 if(!clean.name||!/^\S+@\S+\.\S+$/.test(clean.email)||clean.goal.length<10||!['ui-ux-design','web-design','mobile-app-development','combined'].includes(clean.service))return res.status(422).json({sent:false});
 if(!process.env.RESEND_API_KEY||!process.env.INQUIRY_FROM)return res.status(503).json({sent:false,mode:'email-draft'});
 try{
 const id=createHash('sha256').update(JSON.stringify(clean)).digest('hex');
 const result=await fetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(8000),headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':id},body:JSON.stringify({from:process.env.INQUIRY_FROM,to:[process.env.INQUIRY_TO||'mayoremails@gmail.com'],reply_to:clean.email,subject:'MayorCreatives project enquiry',text:Object.entries(clean).filter(([,v])=>v).map(([k,v])=>k+' — '+v).join('\n\n')})});
 return res.status(result.ok?200:502).json({sent:result.ok})
 }catch{return res.status(502).json({sent:false})}
};
