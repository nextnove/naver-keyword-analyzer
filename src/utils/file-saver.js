import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * 데이터를 CSV 파일로 저장하는 공통 함수
 */
const writeCsv = async (dirPath, fileName, data) => {
    const header = '키워드,총 검색량,PC 검색량,모바일 검색량,PC 비율(%),모바일 비율(%),경쟁강도\n';
    
    const rows = data.map(item => {
        const pcPct = ((item.pc / item.total) * 100 || 0).toFixed(1);
        const moPct = ((item.mobile / item.total) * 100 || 0).toFixed(1);
        return `${item.keyword},${item.total},${item.pc},${item.mobile},${pcPct},${moPct},${item.compIdx}`;
    }).join('\n');

    const csvContent = '\uFEFF' + header + rows; // 엑셀 한글 깨짐 방지
    const filePath = path.join(dirPath, fileName);
    
    await fs.writeFile(filePath, csvContent, 'utf8');
    return filePath;
};

/**
 * 연관 순/검색량 순 두 개의 파일을 생성합니다.
 */
export const saveResultsToCsv = async (keywords, results) => {
    const dirPath = path.join(process.cwd(), 'outputs');
    
    try {
        await fs.mkdir(dirPath, { recursive: true });

        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        const baseName = `${keywords[0]}_${timestamp}`;

        // 1. 연관 키워드 순 저장
        const relatedFile = await writeCsv(dirPath, `${baseName}_연관검색어.csv`, results.byRelated);
        
        // 2. 검색량 순 저장
        const volumeFile = await writeCsv(dirPath, `${baseName}_검색량순.csv`, results.byVolume);

        return { relatedFile, volumeFile };
    } catch (error) {
        throw new Error(`파일 저장 중 오류 발생: ${error.message}`);
    }
};