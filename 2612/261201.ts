type Command = 
 | ["enqueue", number]
 | ["dequeue"]
 | ["peek"]
 | ["size"]
 | ["isEmpty"];

type Commands = Command[];

const processQueueTs = (operations: Commands): (number | null | boolean)[]  => {
  // 空配列のキューを作成する
  const queue: number[] = [];
  // 操作の結果を格納する空配列を作成する
  const result: (number | null | boolean)[] = [];
  // 先頭の要素を指すhead=0を作成する
  let head: number = 0;
  // operationsのデータの数の分、先頭の命令に沿って以下を実行する
  for (let i = 0; i < operations.length; i++) {
    const operation = operations[i];
    if (operation[0] === "enqueue") {
      // enqueueであれば、キューの空配列に同じ組の数字を格納する
      queue.push(operation[1]);
    } else if (operation[0] === "dequeue") {
      // dequeueであれば、操作結果の配列にheadに入っている数に従ったキューにある数を格納し、headを+1する
      // ただし、キューが空だとnullを入れる
      if (queue.length > head) {
        result.push(queue[head]);
        head += 1;
      } else {
        result.push(null);
      }
    } else if (operation[0] === "peek") {
      // peekであれば、headに入っている数に従ったキューの数を格納する
      // ただし、キューが空だとnullを入れる
      if (queue.length > head) {
        result.push(queue[head]);
      } else {
        result.push(null);
      }
    } else if (operation[0] === "size") {
      // sizeであれば、キューの数-headを操作結果の配列に入れる
      result.push(queue.length - head);
    } else if (operation[0] === "isEmpty") {
      // isEmptyであれば、キューの数-headが0ならtrue、1以上であればfalseを操作結果の配列に入れる
      result.push(queue.length - head === 0);
    }
  }
  // 操作結果の配列を返す
  return result;
};

console.log(processQueueTs([
  ["enqueue", 10],
  ["enqueue", 20],
  ["enqueue", 30],
  ["dequeue"],
  ["peek"],
  ["size"],
  ["enqueue", 40],
  ["dequeue"],
  ["isEmpty"]
]));
// [10, 20, 2, 20, false]

console.log(processQueueTs([
  ["dequeue"],
  ["peek"],
  ["size"],
  ["isEmpty"]
]));
// [null, null, 0, true]

console.log(processQueueTs([
  ["enqueue", 1],
  ["enqueue", 2],
  ["dequeue"],
  ["dequeue"],
  ["isEmpty"],
  ["size"],
  ["dequeue"]
]));
// [1, 2, true, 0, null]

console.log(processQueueTs([
  ["enqueue", 100],
  ["dequeue"],
  ["enqueue", 200],
  ["peek"],
  ["size"],
  ["dequeue"],
  ["isEmpty"]
]));
// [100, 200, 1, 200, true]

console.log(processQueueTs([
  ["enqueue", 5],
  ["enqueue", 5],
  ["enqueue", 0],
  ["enqueue", -10],
  ["dequeue"],
  ["dequeue"],
  ["peek"],
  ["size"],
  ["dequeue"],
  ["dequeue"],
  ["isEmpty"]
]));
// [5, 5, 0, 2, 0, -10, true]

console.log(processQueueTs([]));
// []

console.log(processQueueTs([
  ["enqueue", 10],
  ["dequeue"],
  ["peek"]
]));

// 期待する結果：[10, null]