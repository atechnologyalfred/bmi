const form = document.querySelector('#form');
const input = document.querySelectorAll('input');
const button = document.querySelector('button');
const container = document.querySelector('#container')


//click submit button
form.addEventListener('submit', handler)

let getData = [];
let bmiScore ;

//handler function
function handler(e){
  values(e)
  showData(getData);
  console.log(getData)

}

//collect data
function values (e) {
  e.preventDefault()
  const formData = new FormData(form);
  const getValues = Object.fromEntries(formData)

  const id = Date.now()
  getValues.id = id
  const  {weight, height, age } = getValues;
  getValues.bmi =bmi(+weight, +height, +age);
  getValues.bmiScore = bmiScore;
  getData = [...getData, getValues]
  form.reset()
  return getData;
}


//bmi calculation
function bmi(YourWeight, YourHeight, YourAge) {
    if(!YourAge || !YourHeight ||  !YourWeight){
    alert('Please enter fieds');
    return;
  }
  let bmiValue;
  let bmi = YourWeight/YourHeight**2
  bmiScore = bmi
  bmi =  bmi.toFixed(2);
  
  if(YourAge >= 18){
    bmi < 18.5 ? bmiValue = "Underweight" : bmi >= 18.5 && bmi <=24.9 ? bmiValue = "Normal weight" : bmi >=25 && bmi <=29.9 ? bmiValue = "Overweight" : bmiValue= "Obese";
  } else {
    bmiValue = "age below 18"
    bmiScore = 0
  }
  return bmiValue
  

}



//Dispaly data
function showData () {
  container.innerHTML = ""
  
  getData?.forEach(value => {
    let html = `
    <div>
    <h2>welcome ${value.fullname}(${value.gender})</h2>
    <h2>BMI value: ${value.bmiScore} (${value.bmi}) <h2>
    </div>
    `
    container.insertAdjacentHTML('beforeend', html);
  })
}



for(let getInput of input){
  getInput.style.padding = '.6rem 1.2rem'
  getInput.style.border = '2px solid #555'
  

}
button.style.padding = '.8rem 1.2rem';
button.style.marginTop = '1rem';
button.style.cursor = 'pointer';
button.style.backgroundColor = '#61a34a';
button.style.border = 'none';
button.style.color = '#fff';
button.style.fontSize = '1.6rem';
button.style.textTransform = 'uppercase';
button.style.borderRadius = '.4rem'


