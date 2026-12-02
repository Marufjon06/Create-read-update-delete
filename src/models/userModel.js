const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
    },
    age: {
        type: Number,
    },
    role: {
        type: String,
    },
    email: {
        type: String,
        required: true,
    },
    about: {
        type: String,
        default: 'information about the'
    },
    avatar: {
        type: String,
        default: ''
    }
});

module.exports = mongoose.model('User', userSchema);