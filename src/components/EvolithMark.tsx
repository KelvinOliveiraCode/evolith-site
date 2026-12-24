import {getActiveLockupSrc, getActiveSymbolSrc} from '../config/brand';

interface EvolithMarkProps {
  size?: number;
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Simbolo oficial do EVOLITH (Google Flow), servido a partir do ponto unico
 * src/config/brand.ts sem redesenho, simplificacao ou alteracao de proporcoes.
 */
export function EvolithMark({
  size = 32,
  tone = 'dark',
  className = '',
}: EvolithMarkProps) {
  return (
    <img
      src={getActiveSymbolSrc(tone)}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className={`block shrink-0 object-contain select-none ${className}`}
      style={{width: size, height: size}}
    />
  );
}

interface EvolithLockupProps {
  alt: string;
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Lockup horizontal oficial do EVOLITH (simbolo + EVOLITH em maiusculas),
 * servido a partir do ponto unico src/config/brand.ts.
 */
export function EvolithLockup({
  alt,
  tone = 'dark',
  className = '',
}: EvolithLockupProps) {
  return (
    <img
      src={getActiveLockupSrc(tone)}
      alt={alt}
      className={`block h-auto w-[210px] max-w-full object-contain select-none sm:w-[258px] ${className}`}
    />
  );
}
