class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(arr) {
        let setArr = new Set(arr);

        let c = 0;
        for (let num of arr) {
            if (!setArr.has(num - 1)) {
                let c1 = 0;
                while (setArr.has(num + c1)) {
                    c1++;
                    c = Math.max(c, c1);
                }
            }
        }
        return c;
    }
}
