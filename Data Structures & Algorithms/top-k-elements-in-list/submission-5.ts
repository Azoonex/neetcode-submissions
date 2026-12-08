class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        if(nums.length == k){
            return nums
        }
         const map = new Map<number, number>();
    for (const num of nums) {
     
      if (!map.has(num)) {
        map.set(num, 0);
      }
      const prevValue = map.get(num)! + 1;
      map.set(num, prevValue);
    }
    const asArray = Array.from(map);
   const result = asArray.filter((item) => item[1] > k && item[1] >= k);
    return result.flatMap((v) => v[0]);
    }
}
