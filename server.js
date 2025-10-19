const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const fetchCatFact = async () => {
  try {
    const response = await axios.get("https://catfact.ninja/fact", {
      timeout: 5000,
    });
    return response.data.fact;
  } catch (error) {
    console.error("Error fetching cat fact: ", error);
    return "Sorry, we couldn't fetch a cat fact at the moment.";
  }
};

app.get("/me", async (req, res) => {
  try {
    const catFact = await fetchCatFact();

    const responsePayload = {
      status: "success",
      user: {
        email: process.env.USER_EMAIL || "sakariyauabdullateef993@gmail.com",
        name: process.env.USER_NAME || "Sakariyau Abdullateef",
        stack: process.env.USER_STACK || "Node.js/Express",
      },
      timestamp: new Date().toISOString(),
      fact: catFact,
    };

    res.status(200).json(responsePayload);
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "An error occurred while processing your request.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});