import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import path from 'node:path';
import { getKeywordVolumeData } from '../core/index.js';
import { printResult } from '../utils/formatter.js';
import { saveResultsToCsv } from '../utils/file-saver.js';

/**
 * 네이버 검색광고 키워드 분석 CLI 실행부
 */
async function main() {
  // 1. 입출력 인터페이스 생성
  const rl = createInterface({ input, output });

  try {
    console.log(
      '\n============================================================',
    );
    console.log('   🚀 네이버 키워드 통합 분석 도구');
    console.log('============================================================');

    // 2. 키워드 입력 (예: 제주여행, 캠핑용품)
    const kwAnswer = await rl.question(
      '\n🔎 분석할 키워드를 입력하세요 (공백은 자동으로 제거됩니다):\n> ',
    );
    const keywords = kwAnswer
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    if (keywords.length === 0) {
      console.log('⚠️ 입력된 키워드가 없습니다. 프로그램을 종료합니다.');
      return;
    }

    // 3. 출력할 데이터 개수 설정
    const limitAnswer = await rl.question(
      '\n📊 표시할 결과 개수를 입력하세요 (기본값: 10, 최대 1200):\n> ',
    );
    const limit = parseInt(limitAnswer, 10) || 10;

    console.log(`\n⏳ 데이터를 수집하고 분석 중입니다... 잠시만 기다려주세요.`);

    // 4. 핵심 로직 호출 (Core 모듈 실행)
    const results = await getKeywordVolumeData(keywords, limit);

    // 5. 터미널 결과 출력 (formatter 활용)
    // 연관순/검색량순 표 2개와 막대그래프를 출력합니다.
    printResult(results);

    // 6. CSV 저장 단계
    console.log(
      '\n------------------------------------------------------------',
    );
    const saveAnswer = await rl.question(
      '💾 분석 결과를 CSV 파일(2종)로 저장하시겠습니까? (y/n):\n> ',
    );

    if (saveAnswer.toLowerCase() === 'y') {
      const { relatedFile, volumeFile } = await saveResultsToCsv(
        keywords,
        results,
      );

      console.log(`\n✅ 파일 저장 성공! (outputs 폴더를 확인하세요)`);
      console.log(` 📂 연관순 결과: ${path.basename(relatedFile)}`);
      console.log(` 📂 검색량순 결과: ${path.basename(volumeFile)}`);
    } else {
      console.log('\nℹ️ 파일 저장을 건너뛰었습니다.');
    }
  } catch (error) {
    console.error('\n❌ 프로그램 실행 중 오류가 발생했습니다:');
    console.error(` 👉 ${error.message}`);
  } finally {
    // 7. 인터페이스 닫기 및 종료
    rl.close();
    console.log('\n👋 분석을 종료합니다. 이용해 주셔서 감사합니다.\n');
  }
}

// 스크립트 실행
main();
