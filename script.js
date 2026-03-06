
function uploadImage(){

let file = document.getElementById("imageInput").files[0]

let formData = new FormData()
formData.append("image", file)

fetch("/upload",{
method:"POST",
body:formData
})
.then(res=>res.json())
.then(data=>{

document.getElementById("result").innerHTML =
`Crop: ${data.crop}<br>
Disease: ${data.disease}<br>
Confidence: ${data.confidence}<br>
Treatment: ${data.treatment}`

speak(data.treatment)

})

}

function startVoice(){

const recognition = new webkitSpeechRecognition()

recognition.onresult = function(event){

let text = event.results[0][0].transcript

document.getElementById("result").innerHTML = "You said: " + text

speak("Advice recorded: " + text)

}

recognition.start()

}

function speak(text){

let speech = new SpeechSynthesisUtterance(text)
speech.lang = "en-IN"
speechSynthesis.speak(speech)

}
