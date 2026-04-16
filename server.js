const express = require("express")
const QRCode = require("qrcode")
const bodyParser = require("body-parser")
const path = require("path")

const app = express()
const PORT = process.env.PORT || 3000

// Set EJS as templating engine
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

// Middleware
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(express.static("public"))

// Routes
app.get("/", (req, res) => {
  res.render("index", { qrCode: null, url: null, error: null })
})

app.post("/generate", async (req, res) => {
  const { url } = req.body

  if (!url) {
    return res.render("index", {
      qrCode: null,
      url: null,
      error: "Please enter a valid URL",
    })
  }

  try {
    // Validate URL format
    let validUrl = url
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      validUrl = "https://" + url
    }

    // Generate QR code as data URL
    const qrCodeDataURL = await QRCode.toDataURL(validUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
    })

    res.render("index", {
      qrCode: qrCodeDataURL,
      url: validUrl,
      error: null,
    })
  } catch (error) {
    console.error("Error generating QR code:", error)
    res.render("index", {
      qrCode: null,
      url: null,
      error: "Error generating QR code. Please try again.",
    })
  }
})


app.post("/api/generate", async (req, res) => {
  const { url } = req.body

  if (!url) {
    return res.status(400).json({ error: "URL is required" })
  }

  try {
    let validUrl = url
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      validUrl = "https://" + url
    }

    const qrCodeDataURL = await QRCode.toDataURL(validUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
    })

    res.json({
      success: true,
      qrCode: qrCodeDataURL,
      url: validUrl,
    })
  } catch (error) {
    console.error("Error generating QR code:", error)
    res.status(500).json({
      success: false,
      error: "Error generating QR code",
    })
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
