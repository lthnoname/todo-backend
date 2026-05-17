import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
    user: {type: mongoose.Types.ObjectId, ref: 'User', required: true},
    content: {type: String, required: true},
    createdAt: {type: Date, default: Date.now}
});

const taskSchema = new mongoose.Schema({
    title:{
        type: String,
        required: [true, "Tiêu đề là bắt buộc"],
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: ['todo', 'in-progress', 'done'],
        default: 'todo'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },
    dueDate: {type: Date,},
    owner:{
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedTo:{
        type: mongoose.Types.ObjectId,
        ref: 'User'
    },
    comments: [commentSchema],
     attachments: [{ filename: String, path: String, uploadedAt: { type: Date, default: Date.now } }],
    onlineDocument: { type: String, default: '' }, // link Google Docs / Notion
},{timestamps: true});

const Task = mongoose.model('Task', taskSchema);
export default Task;