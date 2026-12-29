// All other Firestore paths keep using the native SDK unchanged.
import * as native from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js';
import {createFabricacionAdapter} from './ldh-fabricacion-store-core.mjs';
export * from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js';
const adapter=createFabricacionAdapter(native);
export const {getDoc,getDocFromServer,onSnapshot,runTransaction,setDoc,updateDoc,deleteDoc}=adapter;
export const activateFabricacionV200=adapter.activate;
export const getFabricacionPhaseDoc=adapter.getPhaseDoc;
