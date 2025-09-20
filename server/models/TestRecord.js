const mongoose = require("mongoose");

const TestRecordSchema = new mongoose.Schema({
  email: String,
  answers: Object,
  score: Number,
  tabSwitches: Number,
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("TestRecord", TestRecordSchema);
