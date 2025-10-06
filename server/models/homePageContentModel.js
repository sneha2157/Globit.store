import mongoose from 'mongoose';

const homePageContentSchema = new mongoose.Schema({
  productSectionHeading: {
    type: String,
    required: true,
    default: 'Our Products',
  },
  // You can add other editable homepage fields here in the future
});

const HomePageContent = mongoose.model('HomePageContent', homePageContentSchema);

// Ensure a single document exists
HomePageContent.countDocuments({}).then(count => {
  if (count === 0) {
    HomePageContent.create({}); // Creates a doc with the default heading
  }
});

export default HomePageContent;
