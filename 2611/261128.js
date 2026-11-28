// サーバーがリクエストを受け付けた時刻を格納した整数配列timesを受け取り、それぞれの時刻について、
// 現在から過去3000ミリ秒以内に受け付けたリクエストの件数を求める関数countRecentRequestsを作成してください。

const countRecentRequests = (times) => {
  // キューの空配列を作る
  const queue = [];
  // 件数を入れる空の結果配列を作る
  const result = [];
  // timesの数の分ループする
  for (let i = 0; i < times.length; i++) {
    // 現在の数から3000ミリ秒経っている時刻がキューの中にある間キューから外に出す
    while (queue.length !== 0 && times[i] - 3000 > queue[0]) {
     queue.shift();
    }
    // 現在のリクエストをキューに追加する
    queue.push(times[i]);
    // キューに時間を格納する
    result.push(queue.length);
  }
  // 結果を返す
  return result;
};

console.log(countRecentRequests([1, 100, 3001, 3002, 6000]));
// [1, 2, 3, 3, 3]

console.log(countRecentRequests([100, 200, 300, 400]));
// [1, 2, 3, 4]

console.log(countRecentRequests([1, 4000, 8000]));
// [1, 1, 1]

console.log(countRecentRequests([1, 3001, 3002]));
// [1, 2, 2]

console.log(countRecentRequests([1, 2, 3, 4000]));
// [1, 2, 3, 1]

console.log(countRecentRequests([]));
// []