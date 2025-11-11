const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');

async function run() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('university');
        const NewStudents = db.collection('NewStudents');

        
        const insertOneResult = await NewStudents.insertOne({
            name: "Ali",
            age: 35,
            department: "Networking"
        });
        console.log('Inserted one document with _id:', insertOneResult.insertedId);

        
        const insertManyResult = await NewStudents.insertMany([
            { name: "nuur", age: 25, department: "Software" },
            { name: "xaawo", age: 82, department: "Networking" },
            { name: "xaliimo", age: 43, department: "Database" }
        ]);
        console.log('Inserted many documents:', insertManyResult.insertedCount);

       
        const allStudents = await NewStudents.find({}).toArray();
        console.log('\nAll Students:', allStudents);

      
        const oneStudent = await NewStudents.findOne({ name: "farax" });
        console.log('\nFind One:', oneStudent);

        
        const manyStudents = await NewStudents.find({ department: "Software" }).toArray();
        console.log('\nFind Many:', manyStudents);

        
        const updateOneResult = await NewStudents.updateOne(
            { name: "tasliim" },
            { $set: { age: 24 } }
        );
        console.log('\nUpdated One:', updateOneResult.modifiedCount);

       
        const updateManyResult = await NewStudents.updateMany(
            { department: "Networking" },
            { $set: { department: "Network Engineering" } }
        );
        console.log('Updated Many:', updateManyResult.modifiedCount);

        
        const deleteOneResult = await NewStudents.deleteOne({ name: "ali" });
        console.log('\nDeleted One:', deleteOneResult.deletedCount);

        
        const deleteManyResult = await NewStudents.deleteMany({ age: { $gt: 60 } });
        console.log('Deleted Many:', deleteManyResult.deletedCount);

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.close();
        console.log('\nConnection Closed');
    }
}
run();