const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mydatabase', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});
const courseSchema = new mongoose.Schema({
    name: {
        type: String,   
        required: true,
    },
    students: {
        type: [{
            name: {
                type: String,
                required: true,
            },
            score: {
                type: Number,
                min: 0,
                max: 100,
            }
        }],
        required: true,
    },
}); 

const Course = mongoose.model('Course', courseSchema);
