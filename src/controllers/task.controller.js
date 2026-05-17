import Task from '../models/Task.Model.js';

//Lấy tất cả task của user
const getTasks = async(req, res, next) => {
    try{
        const tasks = await Task.find({owner: req.user._id}).populate('assignedTo', 'username').sort({createdAt: -1});
        res.json(tasks);
    }catch(error){
        next(error);
    }
}

// Hàm hỗ trợ để xử lý tương thích giữa description và status
const handleCompatibility = (data) => {
    const statusValues = ['todo', 'in-progress', 'done'];
    // Nếu frontend gửi description có giá trị là một trạng thái hợp lệ, và không gửi status
    if (data.description && statusValues.includes(data.description) && !data.status) {
        data.status = data.description;
        // Xóa hoặc giữ description tùy thuộc vào việc bạn có muốn dùng nó làm text không
        // Ở đây ta tạm thời xóa để tránh ghi đè chữ "todo" vào mô tả
        data.description = ''; 
    }
    return data;
};

//update task
const updateTask = async(req, res, next) => {
    try{
        let updateData = { ...req.body };
        updateData = handleCompatibility(updateData);

        const task = await Task.findOneAndUpdate(
            {_id: req.params.id, owner: req.user._id}, 
            updateData, 
            {new: true, runValidators: true}
        );
        
        if (!task) return res.status(404).json({ message: 'Không tìm thấy task' });
        res.json(task);
    }catch(error){
        next(error);
    }
}

//lấy 1 task
const getTask = async(req, res, next) => {
    try{
        const task = await Task.findOne({ _id: req.params.id, owner: req.user._id}).populate('assignedTo', 'username').populate('comments.user', 'username');
        if(!task) return res.status(404).json({message: "Không tìm thấy task"});
        res.json(task);
    }catch(error){
        next(error);
    }
}

//Tạo task
const createTask = async(req, res, next) => {
    try{
        let taskData = { ...req.body, owner: req.user._id };
        taskData = handleCompatibility(taskData);

        const task = await Task.create(taskData);
        res.status(201).json(task);
    }
    catch(error){
        next(error);
    }
}

//xóa task
const deleteTask = async(req, res, next) => {
    try{
        const task = await Task.findOneAndDelete({_id: req.params.id, owner: req.user._id});
        if(!task)   return res.status(404).json({message: "Không tìm thấy task"});
        res.json({message: "Xóa task thành công"});
    }catch(error){
        next(error);
    }
}

//thêm comment
const addComment = async(req, res, next) => {
    try{
        const task = await Task.findOne({_id: req.params.id, owner: req.user._id});
        if(!task) return res.status(404).json({message: "Không tìm thấy task"});
        task.comments.push({user: req.user._id, content: req.body.content});
        await task.save();
        await task.populate('comments.user', 'username');
        res.status(201).json(task.comments);
    }catch(error){
        next(error);
    }
}

//upload file
const uploadAttachment = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: 'Không tìm thấy task' });
    if (!req.file) return res.status(400).json({ message: 'Không có file nào được upload' });

    task.attachments.push({ filename: req.file.originalname, path: req.file.filename });
    await task.save();
    res.status(201).json(task.attachments);
  } catch (error) {
    next(error);
  }
};

export { getTasks, getTask, createTask, updateTask, deleteTask, addComment, uploadAttachment };