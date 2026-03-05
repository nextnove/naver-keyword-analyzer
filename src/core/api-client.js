import axios from 'axios';
import { generateSignature } from './signature.js';

const BASE_URL = 'https://api.searchad.naver.com';

export const createApiClient = ({ apiKey, secretKey, customerId }) => {
    
    // 내부 헬퍼 함수: 헤더 생성
    const getHeaders = (method, uri) => {
        const timestamp = Date.now().toString();
        const signature = generateSignature(timestamp, method, uri, secretKey);
        
        return {
            'Content-Type': 'application/json; charset=UTF-8',
            'X-Timestamp': timestamp,
            'X-API-KEY': apiKey,
            'X-Customer': customerId.toString(),
            'X-Signature': signature
        };
    };

    return async (method, uri, { params, data } = {}) => {
        const response = await axios({
            method,
            url: BASE_URL + uri,
            params,
            data,
            headers: getHeaders(method, uri)
        });
        return response.data;
    };
};