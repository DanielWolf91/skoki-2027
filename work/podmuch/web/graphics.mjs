export {create} from '../render3d.mjs';
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js';

export async function compressedVenue(renderer,paths) {
  const loader=new KTX2Loader().setTranscoderPath(paths.basis).setWorkerLimit(1).detectSupport(renderer);
  try {
    const config=loader.workerConfig;
    if(!config.astcSupported&&!config.bptcSupported&&!config.etc2Supported&&!config.dxtSupported)return null;
    const texture=await loader.loadAsync(paths.ktx);
    if(texture.isCompressedArrayTexture&&texture.image.depth===4&&texture.mipmaps.length>1)return texture;
    texture.dispose();
    return null;
  } finally {
    loader.dispose();
  }
}
