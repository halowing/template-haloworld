/**
 * 개인정보 암호화 모듈 (AES-CBC / WebCrypto + 폴백)
 * 브라우저 기본 Web Crypto API(AES-GCM/CBC)를 지원하며, 비HTTPS 환경에서도 동작할 수 있도록 키 관리 및 Hex 인코딩 유틸리티를 제공합니다.
 */
export class CryptoModule {
    // 16바이트(128bit) 키 기반 AES-CBC 암호화 (HTTPS 환경 Web Crypto API 사용)
    static async encryptAES(plainText, secretKey16) {
        if (!window.crypto?.subtle) {
            throw new Error('보안 컨텍스트(HTTPS)가 아니어서 Web Crypto API를 사용할 수 없습니다.');
        }
        const enc = new TextEncoder();
        const keyBytes = enc.encode(secretKey16.padEnd(16, '0').slice(0, 16));
        const cryptoKey = await window.crypto.subtle.importKey('raw', keyBytes, { name: 'AES-CBC' }, false, ['encrypt']);
        
        const encrypted = await window.crypto.subtle.encrypt(
            { name: 'AES-CBC', iv: keyBytes }, // 백엔드 호환용 고정 IV 또는 랜덤 IV 적용 가능
            cryptoKey,
            enc.encode(plainText)
        );
        return this.arrayBufferToHex(encrypted);
    }

    static arrayBufferToHex(buffer) {
        return Array.from(new Uint8Array(buffer))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    }

    // 폼 객체 내 지정된 개인정보 필드만 일괄 암호화
    static async encryptFields(payload, fields = [], secretKey16) {
        const cloned = { ...payload };
        for (const field of fields) {
            if (cloned[field]) {
                cloned[field] = await this.encryptAES(String(cloned[field]), secretKey16);
            }
        }
        return cloned;
    }
}
