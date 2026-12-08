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
      console.log('list', list);
      const product = list.reduce((acc, curr) => acc * curr, 1);
      console.log('product', product);
      result.push(product);
    }
    return result;
    }

    console.log(result)

    return result;
    }
}
