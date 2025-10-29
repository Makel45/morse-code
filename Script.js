/*
Morse Code Converter Script
by Your Name, date
*/

//component: reference that matches a letter to Morse code
   const MorseCodeReference = {
   'A': '.-',  'B': '-...', 'C': '-.-.',
   'D': '-..',  'E': '.',   'F': '..-.',
   'G': '--.',  'H': '....', 'I': '..',
   'J': '.---', 'K': '-.-',  'L': '.-..',
   'M': '--',  'N': '-.',  'O': '---',
   'P': '.--.', 'Q': '--.-', 'R': '.-.',
   'S': '...',  'T': '-',   'U': '..-',
   'V': '...-', 'W': '.--',  'X': '-..-',
   'Y': '-.--', 'Z': '--..',
   '0': '-----', '1': '.----', '2': '..---',
   '3': '...--', '4': '....-', '5': '.....',
   '6': '-....', '7': '--...', '8': '---..',
   '9': '----.',
   ' ': '/' // space between words
  };
const textCodeMap = Object.entries(MorseCodeReference).reduce((acc, [key, value])
  acc[value] = key;
  return acc;
  },{});
//Component: convert text to Morse code
  function convertToMorse() {
   const input = document.getElementById('input').value.toUpperCase();
   let result = "";
   document.getElementById('input').textContent = " ";

   if (input == "")
   {

    document.getElementById('information').textContent = input + "Please enter text in the input field.";
    return;
   }
   for (let char of input) {
     if (MorseCodeReference[char]) {
      result += MorseCodeReference[char] + " ";
    } else {
      result += "? "; // unknown
    }
   }
document.getElementById('information').textContent = input + " in Morse Code is: ";
   document.getElementById('output').textContent = result.trim();

  }


//Component: convert Morse code to Text
  function convertToText() {
   const inputMorse =document.getElementById('inputMorse').value.toUpperCase();
   let resultText = "";
   document.getElementById('inputMorse').textContent = " ";

   if (inputMorse == "")
   {

    document.getElementById('informatio').textContent = inputMorse + "Please enter text in the input field.";
    return;
   }
   for (let char of inputMorse) {
     if (textCodeMap[char]) {
      resultText += textCodeMap[char] + " ";
    } else {
      resultText += "? "; // unknown
    }
   }
document.getElementById('information').textContent=input + "in Text is: ";
   document.getElementById('outputM').textContent = resultText.trim();

  }
