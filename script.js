let btn =document.querySelector("button");
let input =document.querySelector("input");
let wordInfo=document.querySelector(".word-info");
 

btn.addEventListener("click", ()=>{
    if(input.value.trim()===""){
        alert("Please enter a word");
        return;
    }
  
    getData(input.value);
    wordInfo.style.display="block";
    input.value="";
    input.focus();
});



function addData(word, meaning, partOfSpeech ,synonyms,antonyms) {
  let h = document.createElement("h1");
  h.textContent = word;

  let p1 = document.createElement("p");
  p1.textContent = `Meaning: ${meaning}`;

  let p2 = document.createElement("p");
  p2.textContent = `Part of Speech: ${partOfSpeech}`;

  let p3 = document.createElement("p");
  p3.textContent = `Synonyms: ${synonyms}`;

  let p4 = document.createElement("p");
  p4.textContent = `antonyms: ${antonyms}`;

  wordInfo.appendChild(h);
  wordInfo.appendChild(p1);
  wordInfo.appendChild(p2);
  wordInfo.appendChild(p3);
  wordInfo.appendChild(p4);
}
async function getData(value) {
  try {
    let response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${value}`
    );

    let data = await response.json();

    // check if API returned error object
    if (!Array.isArray(data)) {
      throw new Error("Word not found");
    }

    let word = data[0].word;
    let meaning = data[0].meanings[0].definitions[0].definition;
    let partOfSpeech = data[0].meanings[0].partOfSpeech;

    let synonyms =
      data[0].meanings[0].synonyms.length > 0
        ? data[0].meanings[0].synonyms.join(", ")
        : "Not available";

    let antonyms =
      data[0].meanings[0].antonyms.length > 0
        ? data[0].meanings[0].antonyms.join(", ")
        : "Not available";

    wordInfo.innerHTML = ""; // clear previous result
    addData(word, meaning, partOfSpeech, synonyms, antonyms);
  } catch (error) {
    alert("Word not found in dictionary");
  }
}
