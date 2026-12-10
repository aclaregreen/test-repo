const nums = [80, 90, 100];

function averageScore(nums) {
  const total = nums.reduce((total, num) => (total += num), 0);
  return total / nums.length;
}

const avg = averageScore(nums);
console.log(`The average score is ${avg}`);
