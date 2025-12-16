import crypto from "crypto";

const key = process.env.ENCRYPT_KEY || "";
const iv = process.env.ENCRYPT_IV || "";

export class Encryption {
  static encrypt(plaintext: string): string {
    const cipher = crypto.createCipheriv("aes-256-cbc", Buffer.from(key, "utf8"), Buffer.from(iv, "utf8"));
    let encrypted = cipher.update(plaintext, "utf8", "base64");
    encrypted += cipher.final("base64");
    return encrypted;
  }

  static decrypt(ciphertext: string): string {
    const decipher = crypto.createDecipheriv("aes-256-cbc", Buffer.from(key, "utf8"), Buffer.from(iv, "utf8"));
    let decrypted = decipher.update(ciphertext, "base64", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  }

  // static decryptLogin(ciphertext: string): string {
  //   const buffer = Buffer.from(ciphertext, "base64");
  //   const decompressed = crypto.createInflate().update(buffer);
  //   const decipher = crypto.createDecipheriv("aes-256-cbc", Buffer.from(key, "utf8"), Buffer.from(iv, "utf8"));
  //   let decrypted = decipher.update(decompressed.toString(), "utf8", "utf8");
  //   decrypted += decipher.final("utf8");
  //   return decrypted;
  // }
}
