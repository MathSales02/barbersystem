import * as React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        'auto-rotate'?: boolean;
        'camera-controls'?: boolean;
        'interaction-prompt'?: string;
        'shadow-intensity'?: string;
        'exposure'?: string;
        'shadow-softness'?: string;
        'autoplay'?: boolean;
        'ar'?: boolean;
        loading?: string;
        style?: React.CSSProperties;
      };
    }
  }
}
