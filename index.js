const containerEl = document.querySelector(".container")

const careers = ["astronomer","youtuber","web developer","Instructor","freelancer"]
careerIndex = 0;
characterIndex = 0;
const vowels = ["a","e","i","0","u"]
UpdateText()
function UpdateText(){
    containerEl.innerHTML = `
    <h1>I am ${vowels.includes(careers[careerIndex][0].toLowerCase()) ? "an ":"a "}${careers[careerIndex].slice(0, characterIndex)}</h1>
`
    characterIndex++
    if (characterIndex === careers[careerIndex].length + 1) {
        careerIndex++
        characterIndex = 0
    }
    if (careerIndex === careers.length) {
        careerIndex = 0;
        
    }

    setTimeout(UpdateText,300)

}