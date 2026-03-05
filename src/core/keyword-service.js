const MAX_KEYWORDS_PER_REQUEST = 5;
const SORT_BY = 'total';

/**
 * 배열을 일정 크기로 나누는 유틸리티
 */
const chunkArray = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
};

/**
 * 네이버 API 결과를 우리 도구의 규격에 맞게 변환
 */
const mapItem = (item) => {
    // 수치 데이터가 '< 10' 등으로 올 수 있어 안전하게 숫자형으로 변환
    const pc = typeof item.monthlyPcQcCnt === 'number' ? item.monthlyPcQcCnt : (parseInt(item.monthlyPcQcCnt) || 0);
    const mobile = typeof item.monthlyMobileQcCnt === 'number' ? item.monthlyMobileQcCnt : (parseInt(item.monthlyMobileQcCnt) || 0);
    const total = pc + mobile;

    return {
        keyword: item.relKeyword,
        pc, mobile, total,
        pcClkCnt: item.monthlyAvePcClkCnt ?? 0,
        mobileClkCnt: item.monthlyAveMobileClkCnt ?? 0,
        compIdx: item.compIdx ?? '-',
    };
};

/**
 * [핵심 함수] 키워드 검색량 데이터 조회
 */
export const getSearchVolume = async (apiClient, keywords, limit = 10) => {
    // 💡 방어적 로직: 입력값이 배열이든 단일 문자열이든 상관없이 처리하고, 
    // 모든 키워드에서 공백을 강제로 제거합니다.
    const keywordList = (Array.isArray(keywords) ? keywords : [keywords])
        .map(k => String(k).replace(/\s+/g, ''))
        .filter(Boolean);

    if (keywordList.length === 0) return { byRelated: [], byVolume: [], totalCount: 0 };

    const chunks = chunkArray(keywordList, MAX_KEYWORDS_PER_REQUEST);
    const raw = [];

    for (const chunk of chunks) {
        // 공백이 제거된 키워드들이 안전하게 전달됩니다.
        const data = await apiClient('GET', '/keywordstool', {
            params: { hintKeywords: chunk.join(','), showDetail: '1' }
        });
        raw.push(...(data.keywordList ?? []));
    }

    const mapped = raw.map(mapItem);

    return {
        byRelated: mapped.slice(0, limit),
        byVolume: [...mapped].sort((a, b) => b[SORT_BY] - a[SORT_BY]).slice(0, limit),
        totalCount: mapped.length
    };
};