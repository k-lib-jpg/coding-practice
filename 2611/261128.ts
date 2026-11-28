const countRecentRequestsTs = (times: number[]): number[] => {
  // キューの空配列を作る
  const queue: number[] = [];
  // 件数を入れる空の結果配列を作る
  const result: number[] = [];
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

console.log(countRecentRequestsTs([1, 100, 3001, 3002, 6000]));
// [1, 2, 3, 3, 3]

console.log(countRecentRequestsTs([100, 200, 300, 400]));
// [1, 2, 3, 4]

console.log(countRecentRequestsTs([1, 4000, 8000]));
// [1, 1, 1]

console.log(countRecentRequestsTs([1, 3001, 3002]));
// [1, 2, 2]

console.log(countRecentRequestsTs([1, 2, 3, 4000]));
// [1, 2, 3, 1]

console.log(countRecentRequestsTs([]));
// []