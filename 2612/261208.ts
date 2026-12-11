type Command3 = 
 ["enqueue", number]
 | ["dequeue"]
 | ["getMax"]
 | ["peek"]
 | ["size"]
 | ["isEmpty"]

type Commands3 = Command3[];

const processMonotonicQueueTs = (operations: Commands3): (number | null | boolean)[] => {
  // 空配列のキューを作成する
  const queue: number[] = [];
  // 最大値を格納する空配列の単調キューを作成する
  const monoQueue: number[] = [];
  // 操作の結果を格納する空配列を作成する
  const result: (number | null | boolean)[] = [];
  // 先頭の要素を指すhead=0を作成する
  let head = 0;
  // 単調キューの先頭を指すmonoHead=0を作成する
  let monoHead = 0;
  // operationsのデータの数の分、先頭の命令に沿って以下を実行する
  for (let i = 0; i < operations.length; i++) {
    const operation = operations[i];
    // enqueueの場合、通常のキューに数字を追加する
    // 単調キューが空ではなく、末尾の値が追加する値よりも小さい間、末尾の要素を取り出す
    // その後、単調キューの末尾に数字を加える
    if (operation[0] === "enqueue") {
      queue.push(operation[1]);
      while (monoQueue.length > monoHead && monoQueue[monoQueue.length - 1] < operation[1]) {
        monoQueue.pop();
      }
      monoQueue.push(operation[1]);
    } 
    // dequeueの場合、通常のキューが空でなければ先頭の値を結果配列に格納する
    // 取り出した値と単調キューの先頭の値が一致した場合、単調キューから先頭の数字を抜く
    // headを+1する
    // 空の場合はnullを格納する
    else if (operation[0] === "dequeue") {
      if (queue.length > head) {
        result.push(queue[head]);
        if (queue[head] === monoQueue[monoHead]) {
          monoHead += 1;
        } 
        head += 1;
      } else {
        result.push(null);
      }
    }
    // getMaxの場合
    // 単調キューが空でなければ、単調キューの先頭の数字を結果配列に格納する
    // 空の場合はnullを格納する
    else if (operation[0] === "getMax") {
      if (monoQueue.length > monoHead) {
        result.push(monoQueue[monoHead]);
      } else {
        result.push(null);
      }
    }
    // peekであれば、headに入っている数に従ったキューの数を格納する
    // ただし、キューが空だとnullを入れる
    else if (operation[0] === "peek") {
      if (queue.length > head) {
       result.push(queue[head]);
      } else {
        result.push(null);
      }
    } 
    // sizeであれば、キューの数-headを操作結果の配列に入れる
    else if (operation[0] === "size") {
      result.push(queue.length - head);
    }
    // isEmptyであれば、キューの数-headが0ならtrue、1以上であればfalseを操作結果の配列に入れる
    else if (operation[0] === "isEmpty") {
      result.push(queue.length - head === 0);
    }
  }
  // 操作結果の配列を返す
  return result;
};

console.log(processMonotonicQueueTs([
  ["enqueue", 3],
  ["enqueue", 1],
  ["enqueue", 5],
  ["enqueue", 2],
  ["getMax"],
  ["dequeue"],
  ["getMax"],
  ["dequeue"],
  ["dequeue"],
  ["getMax"],
  ["size"]
]));
// [5, 3, 5, 1, 5, 2, 1]

console.log(processMonotonicQueueTs([
  ["dequeue"],
  ["getMax"],
  ["peek"],
  ["size"],
  ["isEmpty"]
]));
// [null, null, null, 0, true]

console.log(processMonotonicQueueTs([
  ["enqueue", 10],
  ["enqueue", 20],
  ["enqueue", 30],
  ["getMax"],
  ["dequeue"],
  ["getMax"],
  ["dequeue"],
  ["getMax"],
  ["dequeue"],
  ["getMax"],
  ["isEmpty"]
]));
// [30, 10, 30, 20, 30, 30, null, true]

console.log(processMonotonicQueueTs([
  ["enqueue", 30],
  ["enqueue", 20],
  ["enqueue", 10],
  ["getMax"],
  ["dequeue"],
  ["getMax"],
  ["dequeue"],
  ["getMax"],
  ["dequeue"],
  ["isEmpty"]
]));
// [30, 30, 20, 20, 10, 10, true]

console.log(processMonotonicQueueTs([
  ["enqueue", 5],
  ["enqueue", 5],
  ["enqueue", 3],
  ["getMax"],
  ["dequeue"],
  ["getMax"],
  ["dequeue"],
  ["getMax"]
]));
// [5, 5, 5, 5, 3]

console.log(processMonotonicQueueTs([
  ["enqueue", -5],
  ["enqueue", -2],
  ["enqueue", 0],
  ["getMax"],
  ["peek"],
  ["dequeue"],
  ["getMax"],
  ["dequeue"],
  ["dequeue"],
  ["getMax"]
]));
// [0, -5, -5, 0, -2, 0, null]

console.log(processMonotonicQueueTs([
  ["enqueue", 100],
  ["dequeue"],
  ["getMax"],
  ["enqueue", 200],
  ["peek"],
  ["getMax"],
  ["size"],
  ["isEmpty"]
]));
// [100, null, 200, 200, 1, false]

console.log(processMonotonicQueueTs([]));
// []

console.log(processMonotonicQueueTs([
  ["enqueue", 3],
  ["dequeue"],
  ["enqueue", 5],
  ["getMax"],
  ["peek"],
  ["size"]
]));
// [3, 5, 5, 1]

console.log(processMonotonicQueueTs([
  ["enqueue", 10],
  ["dequeue"],
  ["dequeue"],
  ["dequeue"],
  ["size"],
  ["isEmpty"]
]));
// [10, null, null, 0, true]

console.log(processMonotonicQueueTs([
  ["enqueue", 10],
  ["enqueue", 5],
  ["dequeue"],
  ["enqueue", 20],
  ["getMax"],
  ["dequeue"],
  ["getMax"]
]));
// [10, 20, 5, 20]