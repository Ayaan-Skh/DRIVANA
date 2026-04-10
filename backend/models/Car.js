const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // Basic Info
  brand:       { type: String, required: true, trim: true },
  model:       { type: String, required: true, trim: true },
  variant:     { type: String, required: true, trim: true },
  year:        { type: Number, required: true },
  price:       { type: Number, required: true },

  // Specs
  mileage:      { type: Number, required: true },      // km
  fuelType:     { type: String, enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'], required: true },
  transmission: { type: String, enum: ['Manual', 'Automatic', 'CVT', 'DCT'], required: true },
  color:        { type: String, required: true },
  bodyType:     { type: String, enum: ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Convertible', 'MUV', 'Pickup', 'Van'], required: true },
  condition:    { type: String, enum: ['Excellent', 'Good', 'Fair', 'Poor'], required: true },
  owners:       { type: Number, default: 1 },

  // Accident
  hasAccident:      { type: Boolean, default: false },
  accidentDetails:  { type: String, default: '' },

  // Description
  description: { type: String, default: '' },

  // Images (up to 6)
  images: [{ type: String }],

  // Contact
  contactPhone: { type: String, required: true },
  contactEmail: { type: String, required: true },
  city:         { type: String, required: true },

  // Status
  isActive:  { type: Boolean, default: true },
  views:     { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Car', carSchema);
