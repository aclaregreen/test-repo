const nums = [80, 90, 100, 70, 85, 95, 75, 88];

function averageScore(nums) {
  if (nums.length === 0) {
    return 0;
  }
  const total = nums.reduce((total, num) => (total += num), 0);
  return total / nums.length;
}

const avg = averageScore(nums);
console.log(`The average score is ${avg}`);
