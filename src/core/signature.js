import crypto from 'crypto';

/**
 * 네이버 API 서명 생성 함수
 */
export const generateSignature = (timestamp, method, path, secretKey) => {
    const message = `${timestamp}.${method}.${path}`;
    const signature = crypto
        .createHmac('sha256', secretKey)
        .update(message)
        .digest('base64');
    
    return signature;
};