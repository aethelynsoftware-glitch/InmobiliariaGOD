import deployment from '../brand.json' with { type: 'json' };

export interface BrandConfig {
  readonly name: string;
  readonly colors: Readonly<{ background: string; text: string; accent: string }>;
  readonly typography: 'system-ui' | 'serif';
  readonly features: Readonly<{ directory: boolean; leadCapture: boolean }>;
}

function fields(value: unknown, path: string, allowed: string[]): Record<string, unknown> {
  if (typeof value !== 'object' || value === null ||
      ![null, Object.prototype].includes(Object.getPrototypeOf(value)) ||
      Object.keys(value).some(key => !allowed.includes(key))) {
    throw new TypeError(`Configuración inválida en ${path}`);
  }
  return value as Record<string, unknown>;
}

function color(value: unknown, field: string): string {
  if (typeof value !== 'string' || !/^#[0-9a-f]{6}$/i.test(value)) {
    throw new TypeError(`Color inválido en colors.${field}`);
  }
  return value;
}

function luminance(hex: string): number {
  const linear = (start: number) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(1) + 0.7152 * linear(3) + 0.0722 * linear(5);
}

function palette(input: unknown): BrandConfig['colors'] {
  const colors = fields(input, 'colors', ['background', 'text', 'accent']);
  const background = color(colors.background, 'background');
  const text = color(colors.text, 'text');
  const accent = color(colors.accent, 'accent');
  const base = luminance(background);
  for (const [field, value] of Object.entries({ text, accent })) {
    const foreground = luminance(value);
    const ratio = (Math.max(base, foreground) + 0.05) / (Math.min(base, foreground) + 0.05);
    if (ratio < 4.5) throw new TypeError(`Contraste insuficiente entre background y ${field}`);
  }
  return Object.freeze({ background, text, accent });
}

function feature(value: unknown, field: string): boolean {
  if (value === undefined) return false;
  if (typeof value !== 'boolean') throw new TypeError(`Opción inválida en features.${field}`);
  return value;
}

/** Valida un objeto de datos públicos de un despliegue antes de componer la UI. */
export function parseBrandConfig(input: unknown): BrandConfig {
  const config = fields(input, 'brand', ['name', 'colors', 'typography', 'features']);
  const name = typeof config.name === 'string' ? config.name.trim() : '';
  if (!name || name.length > 100 || /\p{Cc}/u.test(name)) {
    throw new TypeError('Nombre de marca inválido');
  }
  const typography = config.typography;
  if (typography !== 'system-ui' && typography !== 'serif') {
    throw new TypeError('Tipografía inválida');
  }
  const features = fields(config.features === undefined ? {} : config.features,
    'features', ['directory', 'leadCapture']);
  return Object.freeze({
    name,
    colors: palette(config.colors),
    typography,
    features: Object.freeze({
      directory: feature(features.directory, 'directory'),
      leadCapture: feature(features.leadCapture, 'leadCapture'),
    }),
  });
}

export const brandConfig = parseBrandConfig(deployment);
