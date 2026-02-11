const showDetails = document.querySelector(".showDetails");
const fullAddress = document.querySelector(".fullAddress");
const formattedAddress = document.querySelector(".formattedAddress");

let apiEndPoint = "https://api.opencagedata.com/geocode/v1/json";
let apiKey = "f5a7ec8649684ed6b69ca7a1884a7448"; // apna key yaha daalo

// api to get user address
const getUserCurrentAddress = async (latitude, longitude) => {

    let query = `${latitude},${longitude}`;
    let apiUrl = `${apiEndPoint}?key=${apiKey}&q=${query}&pretty=1`;

    try {
        const res = await fetch(apiUrl);
        const data = await res.json();

        const { city, state, postcode, country } = data.results[0].components;

        fullAddress.textContent = 
            `User address: ${city}, ${postcode}, ${state}, ${country}`;

        formattedAddress.textContent = 
            data.results[0].formatted;

    } catch (error) {
        console.log(error);
    }
};

document.querySelector('.geo-btn').addEventListener('click', () => {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            (position) => {

                const { latitude, longitude } = position.coords;

                showDetails.textContent =
                    `Latitude: ${latitude} & Longitude: ${longitude}`;

                getUserCurrentAddress(latitude, longitude);
            },
            (error) => {
                showDetails.textContent = error.message;
            }
        );
    }
});
