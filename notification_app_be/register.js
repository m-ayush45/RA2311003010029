const axios = require("axios");

const REGISTER_URL = "http://20.207.122.201/evaluation-service/register";

async function register() {
  try {
    const response = await axios.post(REGISTER_URL, {
      email: "ag6770@srmist.edu.in",  
      name: "Ayush Gautam",
      mobileNo: "7562977026",                  
      githubUsername: "m-ayush45",
      rollNo: "RA2311003010029",
      accessCode: "QkbpxH"           
    });

    console.log("Registration Success:");
    console.log(response.data);

  } catch (err) {
    console.log("Error:", err.response?.data || err.message);
  }
}

register();