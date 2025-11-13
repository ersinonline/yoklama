const mongoose = require('mongoose');
const { Schema } = mongoose;

const attendanceSchema = new Schema({
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  records: [{
    student: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['present', 'absent'],
      required: true,
    },
  }],
  imageUrl: { // Yüklenen yoklama fotoğrafının URL'si
    type: String,
    required: true,
  }
});

const Attendance = mongoose.model('Attendance', attendanceSchema);

module.exports = Attendance;
