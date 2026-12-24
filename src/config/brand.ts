/**
 * PONTO UNICO DE TROCA DA LOGO OFICIAL DO EVOLITH (GOOGLE FLOW)
 *
 * Arquivos originais anexados:
 *   Simbolo: /assets/aistudio/evolith-simbolo-oficial-flow_c72675ca.png
 *   Lockup:  /assets/aistudio/evolith-lockup-oficial-flow_30ffada0.png
 *   Folha:   /assets/aistudio/evolith-logo-oficial-folha-flow_c8375a3e.jpg
 *
 * As versoes em /assets/flow-*.png sao derivadas pixel a pixel dos arquivos
 * oficiais anexados apenas com remocao do fundo escuro para transparencia e,
 * na versao clara, com o osso #EDE6DA convertido para pedra escura #120A10
 * preservando intacta a faixa carmesim #8E2233, como na prova da folha oficial.
 *
 * Este arquivo controla automaticamente:
 *   1. Topo (Header -> EvolithMark, alternando claro/escuro)
 *   2. Rodape (ClosingFooter -> EvolithLockup)
 *   3. Favicon e apple touch icon (sincronizados no <head>)
 *   4. Indicador de progresso (MonolithProgress -> EvolithMark, alternando claro/escuro)
 *   5. Diagramas de espectro, nucleo/bordas e evolucao (EvolithMark)
 */
export interface BrandLogoConfig {
  isProvisional: boolean;
  /** Simbolo oficial sobre fundo escuro (osso #EDE6DA + carmesim #8E2233, fundo transparente). */
  symbol: string;
  /** Simbolo oficial sobre fundo claro (preto ameixa #120A10 + carmesim #8E2233, fundo transparente). */
  symbolLight: string;
  /** Lockup horizontal oficial sobre fundo escuro. */
  lockupDark: string;
  /** Lockup horizontal oficial sobre fundo claro. */
  lockupLight: string;
  /** Arquivo original do simbolo recebido do Google Flow. */
  symbolSource: string;
  /** Arquivo original do lockup recebido do Google Flow. */
  lockupSource: string;
  /** Folha oficial de provas recebida do Google Flow. */
  logoSheet: string;
  /** Favicon padrao (escuro) e alternativo (claro). */
  favicon: string;
  faviconLight: string;
  /** Icone para dispositivos Apple. */
  appleTouchIcon: string;
}

export const BRAND_LOGO: BrandLogoConfig = {
  isProvisional: false,
  symbol: '/assets/flow-symbol-dark.png',
  symbolLight: '/assets/flow-symbol-light.png',
  lockupDark: '/assets/flow-lockup-dark.png',
  lockupLight: '/assets/flow-lockup-light.png',
  symbolSource: '/assets/aistudio/evolith-simbolo-oficial-flow_c72675ca.png',
  lockupSource: '/assets/aistudio/evolith-lockup-oficial-flow_30ffada0.png',
  logoSheet: '/assets/aistudio/evolith-logo-oficial-folha-flow_c8375a3e.jpg',
  favicon: '/assets/flow-symbol-dark.png',
  faviconLight: '/assets/flow-symbol-light.png',
  appleTouchIcon: '/assets/flow-symbol-dark.png',
};

export function getActiveSymbolSrc(tone: 'dark' | 'light' = 'dark'): string {
  return tone === 'light' ? BRAND_LOGO.symbolLight : BRAND_LOGO.symbol;
}

export function getActiveLockupSrc(tone: 'dark' | 'light' = 'dark'): string {
  return tone === 'light' ? BRAND_LOGO.lockupLight : BRAND_LOGO.lockupDark;
}

export function getActiveFaviconSrc(isDark = true): string {
  return isDark ? BRAND_LOGO.favicon : BRAND_LOGO.faviconLight;
}

export function getActiveAppleTouchIconSrc(): string {
  return BRAND_LOGO.appleTouchIcon;
}
