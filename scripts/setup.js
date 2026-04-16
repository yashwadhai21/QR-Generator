const fs = require("fs")
const path = require("path")

// Create necessary directories
const directories = ["views", "public"]

directories.forEach((dir) => {
  const dirPath = path.join(__dirname, "..", dir)
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
    console.log(`Created directory: ${dir}`)
  }
})

console.log('Setup complete! Run "npm install" to install dependencies.')
console.log('Then run "npm start" to start the server.')
