export interface AdBannerConfig {
  id: string;
  name: string;
  key: string;
  width: number;
  height: number;
  scriptSrc: string;
}

export interface AdSmartlinkConfig {
  id: string;
  name: string;
  url: string;
}

export const ADSTERRA_ADS = {
  smartlink1: {
    id: '33214888',
    name: 'Smartlink_1',
    url: 'https://arwf.org/4/10a0a7e3c46d7b1e52fbfbf855daf667',
  } satisfies AdSmartlinkConfig,

  banner160x300_1: {
    id: '33214889',
    name: '160x300_1',
    key: '0aa8cbf19687366324d24e75f7a039c9',
    width: 160,
    height: 300,
    scriptSrc: 'https://bicea.org/22/0aa8cbf19687366324d24e75f7a039c9',
  } satisfies AdBannerConfig,

  banner160x600_1: {
    id: '33214890',
    name: '160x600_1',
    key: 'd5d671304a01b9a5a1e5db1e4f62302e',
    width: 160,
    height: 600,
    scriptSrc: 'https://bicea.org/22/d5d671304a01b9a5a1e5db1e4f62302e',
  } satisfies AdBannerConfig,
} as const;

export function getSafeHttpsUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}
