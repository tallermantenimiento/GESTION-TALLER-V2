// Separate in-memory Firebase auth session. No change to LDH's normal login.
const status=document.getElementById('status'),button=document.getElementById('authorize');
const opener=window.opener,nonce=location.hash.slice(1);
const valid=/^[a-f0-9-]{36}$/i.test(nonce)&&!!opener;
const send=payload=>{if(valid)opener.postMessage({type:'ldh-drive-auth-v1',nonce,...payload},location.origin);};
document.getElementById('cancel').onclick=()=>{try{send({cancelled:true});}finally{window.close();}};
if(!valid)status.textContent='Abre esta conexión desde un diseño o plano de LDH.';
else try{
  const {initializeApp}=await import('https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js');
  const {initializeAuth,inMemoryPersistence,browserPopupRedirectResolver,GoogleAuthProvider,signInWithPopup,signOut}=await import('https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js');
  const app=initializeApp({
    apiKey:"AIzaSyDXKRAam6e8dlHFajtzMNueIo2hUMW-Gkg",
    authDomain:"gestion-taller-v2.firebaseapp.com",
    projectId:"gestion-taller-v2",
    storageBucket:"gestion-taller-v2.firebasestorage.app",
    messagingSenderId:"888590823508",
    appId:"1:888590823508:web:6dfd420a3e7ac17d647dc1"
  },'ldh-drive-readonly-v1');
  const auth=initializeAuth(app,{persistence:inMemoryPersistence,popupRedirectResolver:browserPopupRedirectResolver});
  button.disabled=false;status.textContent='Listo. Inicia sesión con la cuenta corporativa.';
  button.onclick=async()=>{
    button.disabled=true;status.textContent='Esperando autorización de Google…';
    try{
      const provider=new GoogleAuthProvider();
      provider.addScope('https://www.googleapis.com/auth/drive.readonly');
      provider.setCustomParameters({prompt:'select_account'});
      const result=await signInWithPopup(auth,provider);
      const token=GoogleAuthProvider.credentialFromResult(result)?.accessToken;
      if(!token)throw Error('missing-token');
      await signOut(auth).catch(()=>{});
      send({token});status.textContent='Cuenta autorizada. Volviendo al visor…';
      setTimeout(()=>window.close(),300);
    }catch(error){
      const code=error?.code||'';
      status.textContent=code==='auth/popup-blocked'?'Permite las ventanas emergentes para continuar.':code==='auth/popup-closed-by-user'||code==='auth/cancelled-popup-request'?'Autorización cancelada. Puedes intentarlo de nuevo.':'Google no ha autorizado la conexión. Comprueba tu cuenta y las restricciones del administrador de la empresa.';
      button.disabled=false;
    }
  };
}catch{
  status.textContent='No se pudo iniciar Google. Comprueba la conexión o vuelve al visor para elegir la carpeta local.';
}
