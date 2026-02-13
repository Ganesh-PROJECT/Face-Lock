const URL = "https://teachablemachine.withgoogle.com/models/kryN4m0lY/"; // Put your URL here
let model, webcam, labelContainer, maxPredictions;

async function init() {
    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();

    webcam = new tmImage.Webcam(400, 400, true); 
    await webcam.setup(); 
    await webcam.play();
    window.requestAnimationFrame(loop);

    document.getElementById("webcam-container").appendChild(webcam.canvas);
}

async function loop() {
    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}

async function predict() {
    const prediction = await model.predict(webcam.canvas);
    const statusBox = document.getElementById("status-box");

    // Check if "Your Name" (Class 0) has > 90% confidence
    if (prediction[0].probability > 0.90) {
        statusBox.innerText = "ACCESS GRANTED";
        statusBox.className = "unlocked";
    } else {
        statusBox.innerText = "LOCKED";
        statusBox.className = "locked";
    }
}

init();