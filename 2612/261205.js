// デックに対する操作を格納した二次元配列operationsを受け取り、各操作を順番に実行する関数processDequeを作成してください。
const processDeque = (operations) => {
  // 操作の結果を格納する空配列を作成する
  const result = [];
  // 要素を格納するdequeをMapとして作成する
  const deque = new Map();
  // 先頭の要素を指すhead=0を作成する
  let head = 0;
  // 末尾の1つ先を指すtail=0を作成する
  let tail = 0;
  // operationsのデータの数の分、以下を実行する
  for (let i = 0; i < operations.length; i++) {
    const operation = operations[i][0];
    // pushFrontの場合
    // headを-1する
    // dequeにキー: head、値: ペアの数字を追加する
    if (operation === "pushFront") {
      head -= 1;
      deque.set(head, operations[i][1]);
    } 
    // pushBackの場合
    // dequeにキー: tail、値: ペアの数字を追加する
    // tailを+1する
    else if (operation === "pushBack") {
      deque.set(tail, operations[i][1]);
      tail += 1;
    }
    // popFrontの場合
    // dequeが空でなければ
    // headに対応する値を結果配列に入れる
    // headに対応する要素をMapから削除する
    // headを+1する
    // 空の場合はnullを結果配列に入れる
    else if (operation === "popFront") {
      if (deque.size !== 0) {
        result.push(deque.get(head));
        deque.delete(head);
        head += 1;
      } else {
        result.push(null);
      }
    }
    // popBackの場合
    // dequeが空でなければ
    // tailを-1する
    // tailに対応する値を結果配列に入れる
    // tailに対応する要素をMapから削除する
    // 空の場合はnullを結果配列に入れる
    else if (operation === "popBack") {
      if (deque.size !== 0) {
        tail -= 1;
        result.push(deque.get(tail));
        deque.delete(tail);
      } else {
        result.push(null);
      }
    }
    // peekFrontの場合
    // headに対応する値を結果配列に入れる
    // 空の場合はnullを結果配列に入れる
    else if (operation === "peekFront") {
      if (deque.size !== 0 ) {
        result.push(deque.get(head)); 
      } else {
        result.push(null);
      }
    } 
    // peekBackの場合
    // tail-1に対応する値を結果配列に入れる
    // 空の場合はnullを結果配列に入れる
    else if (operation === "peekBack") {
      if (deque.size !== 0 ) {
        result.push(deque.get(tail - 1)); 
      } else {
        result.push(null);
      }
    }
    // sizeの場合
    // Mapの要素数を結果配列に入れる
    else if (operation === "size") {
      result.push(deque.size);
    }
    // isEmptyの場合
    // Mapの要素数が0であればtrue、それ以外はfalseを入れる
    else if (operation === "isEmpty") {
      result.push(deque.size === 0);
    }
  }
  // 結果を返す
  return result;
};

console.log(processDeque([
  ["pushBack", 10],
  ["pushBack", 20],
  ["pushFront", 5],
  ["peekFront"],
  ["peekBack"],
  ["popFront"],
  ["pushBack", 30],
  ["popBack"],
  ["size"],
  ["isEmpty"]
]));
// [5, 20, 5, 30, 2, false]

console.log(processDeque([
  ["popFront"],
  ["popBack"],
  ["peekFront"],
  ["peekBack"],
  ["size"],
  ["isEmpty"]
]));
// [null, null, null, null, 0, true]

console.log(processDeque([
  ["pushFront", 10],
  ["pushFront", 20],
  ["pushFront", 30],
  ["popFront"],
  ["popFront"],
  ["popFront"],
  ["isEmpty"]
]));
// [30, 20, 10, true]

console.log(processDeque([
  ["pushBack", 10],
  ["pushBack", 20],
  ["pushBack", 30],
  ["popBack"],
  ["popBack"],
  ["popBack"],
  ["isEmpty"]
]));
// [30, 20, 10, true]

console.log(processDeque([
  ["pushBack", 100],
  ["popFront"],
  ["pushFront", 200],
  ["peekFront"],
  ["peekBack"],
  ["popBack"],
  ["pushBack", 300],
  ["popFront"],
  ["isEmpty"]
]));
// [100, 200, 200, 200, 300, true]

console.log(processDeque([
  ["pushFront", 0],
  ["pushBack", -10],
  ["pushFront", 5],
  ["pushBack", 5],
  ["size"],
  ["popFront"],
  ["popBack"],
  ["peekFront"],
  ["peekBack"],
  ["size"]
]));
// [4, 5, 5, 0, -10, 2]

console.log(processDeque([
  ["pushBack", 10],
  ["pushFront", 20],
  ["popFront"],
  ["popBack"],
  ["peekFront"],
  ["peekBack"],
  ["popFront"],
  ["popBack"],
  ["size"],
  ["isEmpty"]
]));
// [20, 10, null, null, null, null, 0, true]

console.log(processDeque([]));
// []