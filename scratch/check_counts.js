
const mongoose = require('mongoose');
const { Enquiry, Review, User, Product } = require('./models');
require('dotenv').config();

const checkCounts = async () => {
  try {
    const dbUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/skytech';
    await mongoose.connect(dbUri);
    console.log('Connected to DB');

    const [enq, rev, usr, prd] = await Promise.all([
      Enquiry.countDocuments(),
      Review.countDocuments(),
      User.countDocuments(),
      Product.countDocuments()
    ]);

    console.log('--- DATABASE COUNTS ---');
    console.log('Enquiries:', enq);
    console.log('Reviews:', rev);
    console.log('Users:', usr);
    console.log('Products:', prd);
    console.log('-----------------------');

    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
};

checkCounts();
