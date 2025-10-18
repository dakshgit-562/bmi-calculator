
   function calculateBMI() {
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    document.getElementById("result").innerText = "⚠️ Please enter valid values!";
    return;
  }

  height = height / 100; // convert cm to meters
  let bmi = (weight / (height * height)).toFixed(1);

  let category = "";
      let color = "white";

      if (bmi < 18.5) {
        category = "Underweight";
        color = "lightblue";
      } else if (bmi < 24.9) {
        category = "Normal weight";
        color = "lightgreen";
      } else if (bmi < 29.9) {
        category = "Overweight";
        color = "orange";
      } else {
        category = "Obese";
        color = "red";
      }

      let result = document.getElementById("result");
      result.innerText = `Your BMI is ${bmi} (${category})`;
      result.style.color = color;
    }

