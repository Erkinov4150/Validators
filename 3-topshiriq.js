
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mydatabase', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    address: {
        street: {
            type: String,
            required: true,
        },
        city: {
            type: String,
            required: true,
        },
        zip: {
            type: String,
            required: true,
            match: /^\d{5}$/,
        },
    },
});
const Company = mongoose.model('Company', companySchema);

const company = new Company({
    name: 'Example Company',
    address: {
        street: '123 Main St',
        city: 'Example City',
        zip: '12345',
    },
});
company.save()
    .then(() => {
        console.log('Company saved successfully');
    })
    .catch((error) => {
        console.error('Error saving company:', error);
    });

