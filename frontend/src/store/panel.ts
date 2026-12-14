import {create} from 'zustand'
type Panel='cart'|'checkout'|'track'|null
export const usePanel=create<{panel:Panel,id:string,open:(panel:Panel,id?:string)=>void}>(set=>({
  panel:null,id:'',open:(panel,id)=>set(state=>({panel,id:id??state.id}))
}))
