// hellohappyworld のゲーム設定・パースロジック

const VALID_RESULTS = ['great', 'good', 'fail'];
const DEFAULT_RESULT = 'fail';

module.exports = {
  id: 'hellohappyworld',
  imagePathSegment: 'hellohappyworld',
  titleMap: {
    ja: 'パロハピと宇宙を冒険しよう！あなたの結果は？',
    en: "Let's go on a space adventure with Hello, Happy World! What's your result?",
    cht: '和Hello, Happy World!一起去宇宙冒險吧!你的結果是?',
  },
  descriptionMap: {
    ja: 'パロハピと宇宙を冒険しよう！',
    en: 'Go on a space adventure with Hello, Happy World!',
    cht: '和Hello, Happy World!一起踏上銀河之旅吧!',
  },

  // クエリパラメータから画像パスを組み立てる
  // query: event.queryStringParameters, language: フォールバック済みの言語コード
  // 画像パス: /ogp/hellohappyworld/<language>/<result>.png (result: great | good | fail)
  getImagePath(query, language) {
    const lang = ['ja', 'en', 'cht'].includes(language) ? language : 'ja';
    const result = VALID_RESULTS.includes(query?.result) ? query.result : DEFAULT_RESULT;
    return `/ogp/${this.imagePathSegment}/${lang}/${result}.png`;
  },
};
