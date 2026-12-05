import * as OTPAuth from "otpauth";

/** 与主流验证器保持一致：30 秒一个周期，6 位数字 */
export const PERIOD = 30;
export const DIGITS = 6;
export const MIN_SECRET_LENGTH = 8;

/** Base32 密钥里常见的空格、连字符、小写都容错掉 */
export const normalizeSecret = (secret: string) => secret.replace(/[\s-]/g, "").toUpperCase();

/** 构造 TOTP 实例；密钥非法时返回 null，避免页面直接抛错 */
export const createTotp = (issuer: string, account: string, secretKey: string): OTPAuth.TOTP | null => {
  const secret = normalizeSecret(secretKey);
  if (secret.length < MIN_SECRET_LENGTH) {
    return null;
  }
  try {
    return new OTPAuth.TOTP({
      issuer: issuer || undefined,
      label: account || issuer || "totp",
      secret: OTPAuth.Secret.fromBase32(secret),
      digits: DIGITS,
      period: PERIOD,
    });
  } catch {
    return null;
  }
};

export const isSecretValid = (secretKey: string) => createTotp("", "", secretKey) !== null;

/** 生成一个随机 Base32 密钥 */
export const generateSecret = () => new OTPAuth.Secret({ size: 20 }).base32;

export interface TotpUriResult {
  issuer: string;
  account: string;
  secretKey: string;
}

/** 解析 otpauth://totp/... 链接，失败返回 null */
export const parseOtpauthUri = (uri: string): TotpUriResult | null => {
  const trimmed = uri.trim();
  if (!trimmed) {
    return null;
  }
  try {
    const parsed = OTPAuth.URI.parse(trimmed);
    if (!(parsed instanceof OTPAuth.TOTP)) {
      return null;
    }
    return {
      issuer: parsed.issuer ?? "",
      account: parsed.label ?? "",
      secretKey: parsed.secret.base32,
    };
  } catch {
    return null;
  }
};

export interface TotpUriResult {
  issuer: string;
  account: string;
  secretKey: string;
}
