class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */

    encode(str) {
        let res = "";
        for (var i = 0; i < str.length; i++) {
            res += str[i].length.toString() + "$" + str[i]
        }
        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */

    decode(str) {
        let res = [], i = 0;
        while (i < str.length) {
            let lim = "", strr = ""
            while (str[i] != "$") {
                lim += str[i];
                i++;
            }
            i++;
            let wlim = i + Number(lim);
            while (i < wlim) {
                strr += str[i];
                i++;
            }
            res.push(strr);
        }

        return res;
    }

}
