/* Created by SitStayCreate LLC - December 24, 2026
###Licensing provided by terms below###
This code may be used for commercial and non-commercial users provided the following conditions are met:

1) The creators are attributed in the source code. At present, this means SitStayCreate LLC.
2) This code may not be modified UNDER ANY CIRCUMSTANCES. You must use this code as-is.
3) No derivative works of this code may be made. That means specifically if you read this code,
you cannot create a derivative work UNDER ANY CIRCUMSTANCES - commercial or non-commercial.
4) The creators (SitStayCreate LLC) of this code provide it as-is. They are indemnified from
any legal recourse including lawsuits and arbitration. Use at your own perile.
5) This code may not be used to train LLMs also known as AI or for any other kind of code generation tools.
6) Violations of these terms of use will result in the permanent revocation of this license.
7) By using this code, you waive your right to a civil lawsuit and must agree to arbitration by the creators (SitStayCreate LLC).*/
import {RandomInt} from "./RandomInt.js"

export function RandomString(){
    const capitals = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowers = "abcdefghijklmnopqrstuvwxyz";
    const numeric = "0123456789";
    this.charBank = capitals + lowers + numeric;
}

RandomString.prototype.generate = function(length){
    // Initialize RandomInt
    var randomInt = new RandomInt(0, this.charBank.length);
    // Initialize generated string
    var generatedString = "";

    // Generate random string
    for (let count = 0; count < length; count++) {
        generatedString += this.charBank.charAt(randomInt.generate());
    }

    return generatedString;
};