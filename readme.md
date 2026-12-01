# Create and use a relational database
Absolute minimum to connect to and read data from a mysql database

Make sure you have MySql server running either as a service - i.e. you installed it, or as a container so the app can connect to it

This demo uses callbacks to interact with the database

You can create and populate the table using workbench or write and run the SQL statements provided

## Endpoints
**GET /people** get everyone from the person table
A query filter can be applied using **?lastName=**. lastName is case sensitive

**GET /person/:id** to get a specific person by their id

