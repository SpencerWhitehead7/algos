// Given two non-negative integers num1 and num2 represented as strings, return the product of num1 and num2, also represented as a string.

// Note: You must not use any built-in BigInteger library or convert the inputs to integer directly.

// Example 1:

// Input: num1 = "2", num2 = "3"
// Output: "6"
// Example 2:

// Input: num1 = "123", num2 = "456"
// Output: "56088"

// Constraints:

// 1 <= num1.length, num2.length <= 200
// num1 and num2 consist of digits only.
// Both num1 and num2 do not contain any leading zero, except the number 0 itself.

package algos

import (
	"bytes"
	"strconv"
	"strings"
)

func multiply(num1 string, num2 string) string {
	num1Len := len(num1)
	num2Len := len(num2)

	num1Chars := strings.Split(num1, "")
	num2Chars := strings.Split(num2, "")

	num1Digits := make([]byte, num1Len)
	for i, c := range num1Chars {
		d, _ := strconv.Atoi(c)
		num1Digits[num1Len-1-i] = byte(d)
	}
	num2Digits := make([]byte, num2Len)
	for i, c := range num2Chars {
		d, _ := strconv.Atoi(c)
		num2Digits[num2Len-1-i] = byte(d)
	}

	sum := make([]byte, num1Len+num2Len)
	for d2i, d2 := range num2Digits {
		for d1i, d1 := range num1Digits {
			subProduct := d2 * d1
			subProductI := d2i*num1Len + d1i
			baseOffset := subProductI/num1Len + subProductI%num1Len
			sumDigitPlace := len(sum) - 1 - baseOffset
			for subProduct > 0 {
				sumDigit := sum[sumDigitPlace]
				spDigit := subProduct % 10
				placeSum := sumDigit + spDigit

				sum[sumDigitPlace] = placeSum % 10 // replace with lowest digit
				sumDigitPlace -= 1                 // move onto next higher digit
				subProduct /= 10                   // remove lowest digit
				subProduct += placeSum / 10        // add carry
			}
		}
	}
	sum = bytes.TrimLeft(sum, "\x00")
	if len(sum) == 0 {
		return "0"
	}

	sumStringBuilder := strings.Builder{}
	sumStringBuilder.Grow(len(sum))
	for _, d := range sum {
		sumStringBuilder.WriteByte(d + '0')
	}
	return sumStringBuilder.String()
}

// 123, 456
// [
//    3, 2, 1
//    6, 5, 4
// ]
//
// [
//    _,_,_,
//    _,_,_,
//    _,_,_,
// ]
//
// [
//    18, 12, 6, (18, 120, 600) *   1
//    15, 10, 5, (15, 100, 500) *  10
//    12,  8, 4, (12,  80, 400) * 100
// ]
//
// [
//    18, 120, 600
//    15, 100, 500
//    12,  80, 400
// ]
//
// [
//      18,   120,   600
//     150,  1000,  5000
//    1200,  8000, 40000
// ]
//
// 56088

/// 123, 45
// [
//    3, 2, 1
//    5, 4
// ]
//
// [
//    _,_,_,
//    _,_,_,
// ]
//
// [
//    15, 10, 5, (15, 100, 500) *  1
//    12,  8, 4, (12,  80, 400) * 10
// ]
//
// [
//    15, 100, 500
//    12,  80, 400
// ]
//
// [
//     150,  1000,  5000
//    1200,  8000, 40000
// ]
//
// 5535
