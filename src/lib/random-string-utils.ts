import { shuffle } from "es-toolkit";
import { isEmpty } from "es-toolkit/compat";
import { customAlphabet } from "nanoid";

const numbers = "0123456789";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const symbols = "!@#$%&*().";

// 0,1,2,5
const numbersNolookalikes = "346789";
// l,o,s,u,v
const lowercaseNolookalikes = "abcdefghijkmnpqrtwxyz";
// I,O,S,Z
const uppercaseNolookalikes = "ABCDEFGHJKLMNPQRTUVWXY";

interface GeneratePasswordOptions {
  length: number;
  numbers?: boolean;
  lowercase?: boolean;
  uppercase?: boolean;
  symbols?: boolean;
  nolookalikes?: boolean;
  includeAllTypes?: boolean;
}
const defaultOptions: GeneratePasswordOptions = {
  length: 12,
  numbers: true,
  lowercase: true,
  uppercase: true,
  symbols: false,
  nolookalikes: true,
  includeAllTypes: true,
};
const buildCharset = (options?: GeneratePasswordOptions) => {
  const opts = { ...defaultOptions, ...options };
  const chars = [];
  if (opts.numbers) {
    chars.push(opts.nolookalikes ? numbersNolookalikes : numbers);
  }
  if (opts.lowercase) {
    chars.push(opts.nolookalikes ? lowercaseNolookalikes : lowercase);
  }
  if (opts.uppercase) {
    chars.push(opts.nolookalikes ? uppercaseNolookalikes : uppercase);
  }
  if (opts.symbols) {
    chars.push(symbols);
  }
  if (isEmpty(chars)) {
    chars.push(lowercase);
  }

  return chars;
};

/** 当前选项下可选字符的总数，用于估算熵值 */
const getPasswordCharsetSize = (options?: GeneratePasswordOptions) => {
  return new Set(buildCharset(options).join("")).size;
};

const generatePassword = (options?: GeneratePasswordOptions) => {
  const opts = { ...defaultOptions, ...options };
  const length = opts.length;
  const chars = buildCharset(opts);

  let result = "";
  if (opts.includeAllTypes) {
    const required = [];
    for (const item of chars) {
      required.push(customAlphabet(item)(1));
    }
    // 避免超长
    result += shuffle(required).slice(0, length).join("");
  }
  if (result.length < length) {
    result += customAlphabet(chars.join(""))(length - result.length);
  }

  return result;
};

export { type GeneratePasswordOptions, generatePassword, getPasswordCharsetSize };
