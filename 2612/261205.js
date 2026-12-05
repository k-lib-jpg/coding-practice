const processDeque = (operations) => {
  // 操作の結果を格納する空配列を作成する
  // 要素を格納するdequeをmapとして作成する
  // operationsのデータの数の分、先頭の命令に沿って以下を実行する
  // pushFrontの場合、キューの先頭にペアの数字を追加する(キー: 0から-1ずつ追加、要素数: ペアの数字)
  // pushBackの場合、キューの末尾にペアの数字を追加する(キー: 1から+1ずつ追加、要素数: ペアの数字)
  // popFrontの場合、キューの先頭の要素をmapから削除する。そして要素数を配列に入れる。
  // キューが空の場合、nullを結果配列に入れる
  // popBackの場合、キューの末尾の要素をmapから削除する。そして要素数を配列に入れる
  // キューが空の場合、nullを結果配列に入れる
  // peekFrontの場合、一番要素が小さいものを結果配列に入れる
  // キューが空の場合、nullを結果配列に入れる
  // peekBackの場合、一番要素が大きいものを結果配列に入れる
  // キューが空の場合、nullを結果配列に入れる
  // sizeの場合、mapに入っている要素数を結果配列に入れる
  // isEmptyの場合、要素数が0であればtrue、それ以外はfalseを結果配列に入れる
  // 結果を返す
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