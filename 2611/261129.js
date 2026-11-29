// チケットを購入するために、複数の人が列に並んでいます。
// 整数配列ticketsには、それぞれの人が購入したいチケットの枚数が格納されています。
// チケットの購入には、以下のルールがあります。
// - 列の先頭の人がチケットを1枚購入する。
// - チケット1枚の購入には1秒かかる。
// - まだ購入したいチケットが残っている場合は、列の末尾に並び直す。
// - 必要なチケットをすべて購入した場合は、列から離れる。
// 配列ticketsと、対象者の最初のインデックスkを受け取り、対象者が必要なチケットをすべて購入するまでにかかる時間を返す関数timeRequiredToBuyを作成してください。

const timeRequiredToBuy = (tickets, k) => {
  // ticketsの配列を格納するためのキューの変数を宣言する
  const queue = [...tickets];
  // 対象のインデックスの位置を管理するための変数を宣言する
  let index = k;
  // かかった時間を入れるための変数を宣言する
  let time = 0;
  // 対象のインデックスにある数が0になるまでループする
  while (queue.length !== 0) {
    // キューのインデックス0を-1する
    queue[0] -= 1;
    // かかった時間を1カウントする
    time += 1;
    // それが0になった場合は、除いたままにする
    // でなければ、キューのインデックス0を除き、末尾に加える
    if (queue[0] === 0) {
      // 対象のインデックスが0になったとき、timeを返して終了する
      if (index === 0) {
        return time;
      }
      queue.shift();
    } else {
      const shiftBuyer = queue.shift();
      queue.push(shiftBuyer);
    }
    // インデックスの位置管理する変数を0でなければ-1する
    // 0であれば、末尾のインデックスを変数に入れる
    if (index !== 0) {
      index -= 1;
    } else {
      index = queue.length - 1;
    }
  }
  return 0;
};

console.log(timeRequiredToBuy([2, 3, 2], 2));
// 6

console.log(timeRequiredToBuy([5, 1, 1, 1], 0));
// 8

console.log(timeRequiredToBuy([1, 1, 1], 0));
// 1

console.log(timeRequiredToBuy([1, 1, 1], 2));
// 3

console.log(timeRequiredToBuy([3, 3, 3], 1));
// 8

console.log(timeRequiredToBuy([1, 4, 2], 1));
// 7

console.log(timeRequiredToBuy([2, 5, 3], 0));
// 4

console.log(timeRequiredToBuy([5], 0));
// 5