class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
         const result = [];

    for (let i = 0; i < nums.length; i++) {
      const currentNums = nums.map((item) => JSON.parse(JSON.stringify(item)));
      console.log(i);
      currentNums.splice(i, 1);

      const res = currentNums.reduce((acc, curr) => acc * curr);

      result.push(res);

      console.log("cur", currentNums);
    }

    console.log(result)

    return result;
    }
}
