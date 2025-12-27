/**
 * Definition for singly-linked list.
 function ListNode(val, next) {
     this.val = (val===undefined ? 0 : val)
      this.next = (next===undefined ? null : next)
  }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */

function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}

const l1 = new ListNode(2, new ListNode(4, new ListNode(3)));
const l2 = new ListNode(5, new ListNode(6, new ListNode(4)));

var addTwoNumbers = function (l1, l2) {
  let sum1 = 0;

  let dummy = l1;
  let multiplier = 1;

  while (dummy) {
    sum1 += dummy.val * multiplier;
    multiplier *= 10;
    dummy = dummy.next;
  }

  let sum2 = 0;
  dummy = l2;
  multiplier = 1;

  while (dummy) {
    sum2 += dummy.val * multiplier;
    multiplier *= 10;
    dummy = dummy.next;
  }

  const totalSum = sum1 + sum2;
  multiplier = 10;

  dummy = new ListNode(0, undefined);
  const head = dummy;

  console.log("reached here");

  let curSum = totalSum;

  while (dummy) {
    dummy.val = curSum % 10;

    curSum = Math.floor(curSum / 10);

    if (curSum == 0) break;

    dummy.next = new ListNode(0, undefined);
    dummy = dummy.next;
  }

  return head;
};

addTwoNumbers(l1, l2);
