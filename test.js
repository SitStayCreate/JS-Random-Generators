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
import {RandomInt} from "./RandomInt.js";
import {RandomString} from "./RandomString.js"

function testRandomInt(cycles){
    var assert = true;
    var range = 1000;
    var lowerBound = 10;
    var randomInt = new RandomInt(lowerBound, range);
    var generatedNumber = randomInt.generate();
    for(var count = 0; count < cycles; count++){
        if(generatedNumber >= (range + lowerBound) || generatedNumber < lowerBound){
            assert = false;
        }
    }
    if(assert){
        console.log("Passed");
    } else {
        console.log("Failed");
    }
}

function testRandomString(cycles){
    var assert = true;
    const capitals = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowers = "abcdefghijklmnopqrstuvwxyz";
    const numeric = "0123456789";
    var testSet = capitals + lowers + numeric;
    const randomString = new RandomString();
    // TODO: Generate strings and remove chars until complete set is matched
    var generatedString = randomString.generate();
    
}

console.log("Test RandomInt.js");
console.log("Assert: Passed");
testRandomInt(10000);

// TODO: Test RandomString