import mongoose from "mongoose";
async function connect(){
    await mongoose.connect("mongodb+srv://ayush:Ayush%40858@cluster0.t9ri891.mongodb.net/course-selling-app");

}
connect().then(() => {}).catch((err) => {
    console.log('Something down with the database');
})

const userSchema = new mongoose.Schema({
    firstName : {
        type : String,
        required : true
    },
    lastName : {
        type : String,
        required : true
    },
    username : {
        type : String,
        required : true
    },
    password : {
        type : String,
        required : true
    },
    purchasedCourses : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Courses'
    }]
})


const courseSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    price : {
        type : Number,
        required : true
    }
})



const adminSchema  =  new mongoose.Schema({
    firstName : {
        type : String,
        required : true
    },
    lastName : {
        type : String,
        required : true
    },
    username : {
        type : String,
        required : true
    },
    password : {
        type : String,
        required : true
    }
})

export const Admin = mongoose.model('Admin',adminSchema);
export const User = mongoose.model('Users',userSchema);
export const Course = mongoose.model('Courses',courseSchema);
