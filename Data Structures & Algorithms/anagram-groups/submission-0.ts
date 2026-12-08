class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
         const map = new Map<string, string[]>();

    for (const word of str) {
      const key = word.split("").sort().join("");
      console.log(key);

      if (!map.has(key)) {
        map.set(key, []);
      }
      // act cat
      map.get(key)!.push(word);
    }
    return [...map.values()];
    }
}
