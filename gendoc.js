const swaggerAutogen = require('swagger-autogen')()
const outputFile = './swagger.json'
const endpointsFiles = ['./server.js']
const doc = {
	info: {
		version: '1',
		title: 'FIFA match REST API documentation',
		description: 'Documentation for REST API'
	},
	host: 'localhost:3000'
}

swaggerAutogen(outputFile, endpointsFiles, doc)