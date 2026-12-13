import {createClient} from '@supabase/supabase-js';
const tasks=new Set(['cv','interview','business','writing','translate','quiz','dictionary','summarize','flashcards','programming']);
function send(res,status,body){res.status(status).setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');return res.end(JSON.stringify(body));}
export default async function handler(req,res){
 if(req.method!=='POST')return send(res,405,{error:'Méthode non autorisée.'});
 const token=(req.headers.authorization||'').replace(/^Bearer /,'');
 if(!token)return send(res,401,{error:'Connectez-vous pour utiliser les assistants.'});
 const url=process.env.VITE_SUPABASE_URL,key=process.env.VITE_SUPABASE_ANON_KEY,oidc=process.env.VERCEL_OIDC_TOKEN;
 if(!url||!key||!oidc)return send(res,503,{error:'Le service IA n’est pas configuré sur ce déploiement.'});
 const supabase=createClient(url,key,{global:{headers:{Authorization:'Bearer '+token}},auth:{persistSession:false,autoRefreshToken:false}});
 try{
  const {data,error}=await supabase.auth.getUser(token);if(error||!data.user)return send(res,401,{error:'Session invalide. Reconnectez-vous.'});
  const body=req.body&&typeof req.body==='object'?req.body:{},task=String(body.task||''),input=typeof body.input==='string'?body.input.trim().slice(0,8000):'',language=String(body.language||'français').slice(0,30);
  if(!tasks.has(task)||!input)return send(res,400,{error:'Choisissez un outil et fournissez des informations.'});
  const {data:isAdmin,error:adminError}=await supabase.rpc('is_haify_admin');if(adminError)return send(res,403,{error:'Vérification des droits impossible.'});
  if(!isAdmin){const {data:used,error:quotaError}=await supabase.rpc('consume_haify_ai_request',{p_user_id:data.user.id});if(quotaError)return send(res,503,{error:'Vérification du quota indisponible.'});if(used===0)return send(res,429,{error:'Limite quotidienne du tuteur atteinte. Réessayez demain.'});}
  const names={cv:'Création de CV',interview:'Simulation d’entretien',business:'Plan d’entreprise',writing:'Correction de rédaction',translate:'Traduction pédagogique',quiz:'Création de quiz',dictionary:'Dictionnaire intelligent',summarize:'Résumé de cours',flashcards:'Fiches de mémorisation',programming:'Tutorat en programmation'};
  const system='Tu es un assistant pédagogique HAIFY. Réponds en '+language+'. Sois concret, clair et structuré. Ne fabrique jamais d’expérience, de diplôme, de statistiques, de références, de données financières ni de faits. Pour les chiffres, indique les hypothèses et limites. Pour un CV, laisse des champs à compléter plutôt que d’inventer. Pour un entretien, fais une seule question à la fois si la demande est une simulation interactive. Pour un business plan, précise que les montants sont indicatifs et doivent être vérifiés localement. Pour une traduction, conserve le sens. Pour un quiz, fournis les réponses expliquées à la fin. Respecte la confidentialité et ne demande jamais de mot de passe ou de code bancaire.';
  const prompt=String(body.prompt||names[task]).slice(0,1200);
  const response=await fetch('https://ai-gateway.vercel.sh/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+oidc,'Content-Type':'application/json'},body:JSON.stringify({model:'google/gemini-2.5-flash-lite',messages:[{role:'system',content:system},{role:'user',content:names[task]+'. '+prompt+'\n\nInformations :\n'+input}],temperature:.35,max_tokens:1400}),signal:AbortSignal.timeout(30000)});
  if(!response.ok){const detail=await response.text().catch(()=> '');console.error('HAIFY studio gateway',response.status,detail.slice(0,300));return send(res,response.status===429?429:502,{error:'Le service IA ne répond pas correctement. Réessayez plus tard.'});}
  const result=await response.json(),answer=result?.choices?.[0]?.message?.content;
  if(typeof answer!=='string'||!answer.trim())return send(res,502,{error:'Aucune réponse générée.'});
  return send(res,200,{answer:answer.trim(),remaining:isAdmin?null:undefined});
 }catch(error){console.error('HAIFY studio error',error);return send(res,500,{error:'Une erreur inattendue a interrompu la génération.'});}
}
