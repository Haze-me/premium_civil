import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { imageSrcSet, imageUrl } from '../data/images';

/**
 * Photograph with a loading shimmer and a branded fallback.
 * The wrapper sets the size, so nothing shifts while the file arrives.
 */
export default function SmartImage({ image, sizes = '100vw', priority = false, className = '', imgClassName = '' }) {
  const [status, setStatus] = useState('loading');

  // A cached image can finish before React attaches onLoad.
  const checkCached = (node) => {
    if (node?.complete && node.naturalWidth > 0) setStatus('loaded');
  };

  return (
    <div className={`overflow-hidden bg-navy-800 ${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      {status === 'loading' && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      )}
      {status === 'error' ? (
        <div role="img" aria-label={image.alt} className="blueprint-grid absolute inset-0 flex items-center justify-center">
          <ImageOff aria-hidden="true" className="size-8 text-white/35" />
        </div>
      ) : (
        <img
          ref={checkCached}
          src={imageUrl(image.id, 1280)}
          srcSet={imageSrcSet(image.id)}
          sizes={sizes}
          alt={image.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-out ${
            // The first-screen photo never waits on a fade: it paints as soon as it can.
            priority || status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
