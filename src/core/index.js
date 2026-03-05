import 'dotenv/config';
import { createApiClient } from './api-client.js';
import { getSearchVolume } from './keyword-service.js';

const { NAVER_API_KEY, NAVER_SECRET_KEY, NAVER_CUSTOMER_ID } = process.env;

const apiClient = createApiClient({
    apiKey: NAVER_API_KEY,
    secretKey: NAVER_SECRET_KEY,
    customerId: NAVER_CUSTOMER_ID
});

export const getKeywordVolumeData = async (keywords, limit) => {
    if (!NAVER_API_KEY || !NAVER_SECRET_KEY || !NAVER_CUSTOMER_ID) {
        throw new Error('환경 변수 설정이 누락되었습니다.');
    }
    return await getSearchVolume(apiClient, keywords, limit);
};