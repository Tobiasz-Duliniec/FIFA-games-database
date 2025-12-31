/*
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
*/
const express = require('express');
const bodyParser = require('body-parser');
const http = require('http');
const fs = require('fs');
const { MongoClient } = require('mongodb');
const ObjectId = require('mongodb').ObjectId;
const app = express();
const cors = require('cors');

app.use(cors({origin: '*'}));

const swaggerUi = require('swagger-ui-express');
swaggerDocument = require('./swagger.json');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const server = http.createServer(app);

app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

app.use(express.static('client'));

app.get('/matches', async (req, res) => {
	/* #swagger.description = 'Returns info about all matches'
	#swagger.responses[200] = {description: 'OK',
		schema: [
		  {
			"_id": "69348932b5dc32a142c301be",
			"date": "2014-07-08",
			"countryA": "Germany",
			"countryA_goals": 7,
			"countryB": "Brazil",
			"countryB_goals": 1
		  },
		  {
			"_id": "69349040b5dc32a142c301bf",
			"date": "2018-08-12",
			"countryA": "Austria",
			"countryA_goals": 1,
			"countryB": "Poland",
			"countryB_goals": 1
		  }
		  ]
	}
	*/
	client = new MongoClient("mongodb://localhost:27017");
	database = client.db("fifa_games_database");
	games = database.collection("fifa_games_collection");
	options = {
		sort: {date: 1},
		projection: {_id: 1, countryA: 1, countryA_goals: 1, countryB: 1, countryB_goals: 1, date: 1}
	}
	result = await games.find({}, options).toArray();
	res.json(result);
})

app.get('/matches/:country', async(req, res) =>{
	/* #swagger.description = 'Returns info about all matches of a certain country'
	#swagger.responses[200] = {description: 'OK',
		schema: [
		  {
			"_id": "69348932b5dc32a142c301be",
			"date": "2014-07-08",
			"countryA": "Germany",
			"countryA_goals": 7,
			"countryB": "Brazil",
			"countryB_goals": 1
		  }
	]
	}
	*/
	country = req.params.country;
	client = new MongoClient("mongodb://localhost:27017");
	database = client.db("fifa_games_database");
	games = database.collection("fifa_games_collection");
	query = {$or: [{ countryA: {$eq: country} }, {countryB: {$eq: country} } ] };
	options = {
		sort: {date: 1},
		projection: {countryA: 1, countryA_goals: 1, countryB: 1, countryB_goals: 1, date: 1}
	}
	result = await games.find(query, options).toArray();
	res.json(result);
})

app.post("/matches", async (req, res) => {
	/* #swagger.description = 'Adds a new match'
	#swagger.parameters['match'] = {description: 'Details of a match to add', required: true, schema: {"date":"2025-12-04","countryA":"Poland","countryA_goals":1,"countryB":"Germany","countryB_goals":0}}
	#swagger.responses[200] = {description: 'OK',
		schema: {"date":"2014-07-08","countryA":"Germany","countryA_goals":7,"countryB":"Brazil","countryB_goals":1,"_id":"6934a356f37416dc667b379d"} }
	}
	*/
	client = new MongoClient("mongodb://localhost:27017");
	database = client.db("fifa_games_database");
	games = database.collection("fifa_games_collection");
	result = await games.insertOne(req.body);
	res.json(req.body);
})

app.delete("/matches/:matchid", async (req, res) => {
	/* #swagger.description = 'Deletes a match with a specified ID'
	#swagger.parameters['matchid'] = {in: 'path', description: 'ID of a match that should be deleted', required: true}
	#swagger.responses[200] = {description: 'OK',
		schema: {"acknowledged":true,"deletedCount":1} }
	}
	*/
	matchid = new ObjectId(req.params.matchid);
	client = new MongoClient("mongodb://localhost:27017");
	database = client.db("fifa_games_database");
	games = database.collection("fifa_games_collection");
	query = {_id: {$eq: matchid}};
	result = await games.deleteOne(query);
	res.json(result);
})

app.listen(3000, () => {
	console.log("Server stared at http://127.0.0.1:3000/");
})