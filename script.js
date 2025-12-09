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