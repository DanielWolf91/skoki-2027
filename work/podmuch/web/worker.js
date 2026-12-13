import {unzlibSync} from 'three/addons/libs/fflate.module.js';

self.onmessage=({data:{id,bytes}})=>{
  try {
    const data=unzlibSync(new Uint8Array(bytes));
    const buffer=data.byteLength===data.buffer.byteLength?data.buffer:data.slice().buffer;
    self.postMessage({id,buffer},[buffer]);
  } catch(error) {
    self.postMessage({id,error:error.message});
  }
};
