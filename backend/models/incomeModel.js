import mongoose from "mongoose";    

const incomeSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
    trim: true,
  },
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  date: {
    type: Date,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  type: {
    type: String,
    default: "income",  
  },
}, {
  timestamps: true,
});

incomeSchema.index({ userId: 1, date: -1 });

const incomeModel = mongoose.models.income || mongoose.model("income", incomeSchema);
export default incomeModel;

