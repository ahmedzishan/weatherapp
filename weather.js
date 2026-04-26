
        	const getWeather = async () =>{
           
        	const form =document.getElementById("form")
        	
     
            const search =document.getElementById("search").value
            result.innerHTML =`<h2>Loading...</h2>`

            const api_key ="5c2763adc16eacd9bd5e8d131245fe69"
  
         

        	const url=`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${api_key}&units=metric`
            const response = await fetch(url);
            const data= await response.json();
 

            showWeather(data);
         }

         const showWeather = (data) => {
         	const result = document.getElementById("result");

         	if(data.cod == "404"){
         		result.innerHTML =`<h3>Not found</h3>`
         		return;
         	}
         	result.innerHTML =`

            
         	<div>
               <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="">
            </div>
         	 <div>
             <h3>${data.name}</h3>
             <h3>Temp: ${Math.round(data.main.temp)}&degC</h3>
             <h4>Weather: ${data.weather[0].main}</h4>
             <h4>Humidity:${data.main.humidity}%</h4>
             <h4>Wind:${data.wind.speed} km/h</h4>
            </div>
            `;

         }
        
        form.addEventListener("submit",function(event) {
        	event.preventDefault();
        	getWeather();
        });