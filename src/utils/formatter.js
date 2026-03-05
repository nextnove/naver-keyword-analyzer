/**
 * 데이터를 터미널에 예쁘게 출력하고, 막대그래프로 시각화합니다.
 */
export const printResult = (results) => {
    const { byRelated, byVolume } = results;

    const renderTable = (title, data) => {
        if (!data || data.length === 0) return;

        // 💡 터미널에서는 100개까지만 출력하도록 제한하여 터미널 도배 방지, 100개 이상은 CSV 파일에서 확인
        const displayData = data.slice(0, 100);
        const isTruncated = data.length > 100;

        console.log(`\n✨ [${title}${isTruncated ? ' (상위 100개 요약)' : ''}]`);
        console.log('--------------------------------------------------------------------------------------------');
        console.log(' 키워드             |   총 검색량  |   PC 검색량(비율)   |  모바일 검색량(비율)  |   그래프');
        console.log('--------------------------------------------------------------------------------------------');

        // 그래프 스케일 계산 (현재 출력되는 데이터 중 최대값 기준)
        const maxTotal = Math.max(...displayData.map(item => item.total)) || 1;

        displayData.forEach(item => {
            const pcPct = ((item.pc / (item.total || 1)) * 100).toFixed(1);
            const moPct = ((item.mobile / (item.total || 1)) * 100).toFixed(1);
            
            // 막대그래프 생성 (최대 15칸)
            const barLength = Math.round((item.total / maxTotal) * 15);
            const bar = '■'.repeat(barLength);

            // 출력 포맷 설정 (작성자님의 기존 스타일 유지)
            const nameField = item.keyword.padEnd(16).slice(0, 16);
            const totalField = item.total.toLocaleString().padStart(10);
            const pcField = `${item.pc.toLocaleString().padStart(8)} (${pcPct.padStart(5)}%)`;
            const moField = `${item.mobile.toLocaleString().padStart(8)} (${moPct.padStart(5)}%)`;

            console.log(
                `${nameField} | ` +
                `${totalField} | ` +
                `${pcField} | ` +
                `${moField} | ` +
                `${bar}`
            );
        });

        if (isTruncated) {
            console.log(`\n⚠️  데이터가 너무 많아 터미널에는 상위 100개만 표시했습니다.`);
            console.log(`👉 전체 ${data.length}개 데이터는 저장된 CSV 파일에서 확인하세요!`);
        }
        console.log('--------------------------------------------------------------------------------------------');
    };

    // 1. 연관키워드 검색량 조회 결과
    renderTable("연관키워드 검색량 조회 결과", byRelated);

    // 2. 검색량 순 상위 키워드 분석
    renderTable("검색량 순 상위 키워드 분석", byVolume);
};