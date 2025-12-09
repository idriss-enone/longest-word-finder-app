function findLongestWordLength(sentence){
  let longestWordCount = 0;
  let arrayWord = sentence.split(' ');

  for(let word of arrayWord){

    let wordLength = word.length
    if(wordLength > longestWordCount ){
      longestWordCount = wordLength;
    }
  }
  return longestWordCount;
}

const longestWordLength = findLongestWordLength("The quick brown fox jumped over the lazy dog") // 6
console.log(longestWordLength)

const longestWordLength1 = findLongestWordLength("May the force be with you") //5
console.log(longestWordLength1)

const longestWordLength2 = findLongestWordLength("Google do a barrel roll"); //6
console.log(longestWordLength2);

const longestWordLength3 = findLongestWordLength("What is the average airspeed velocity of an unladen swallow"); //8
console.log(longestWordLength3);

const longestWordLength4 = findLongestWordLength("What if we try a super-long word such as otorhinolaryngology") //19
console.log(longestWordLength4);