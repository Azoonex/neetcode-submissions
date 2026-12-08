class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
         const result = [];

    for (let i = 0; i < nums.length; i++) {
      const result = [];
    for (let i = 0; i < nums.length; i++) {
          const list = nums.slice(i + 1).concat(nums.slice(0, i));
      list.at(-1) === undefined || list.at(-1) === null || list.at(-1) === 0
        ? list.push(Math.abs(list.at(-1) ?? 0))
        : null;
      const product = list.reduce((acc, curr) => acc * curr, 1);
      result.push(product === -0 ? Math.abs(product) : product);
    }
    return result;
    }

    console.log(result)

    return result;
    }
}
