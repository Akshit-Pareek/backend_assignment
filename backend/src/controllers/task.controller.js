const pool = require('../config/db');
const redisClient = require('../config/redis');

const invalidateTaskCache = async (userId) => {
    try {
        await redisClient.del(`tasks:${userId}`);
        await redisClient.del('tasks:admin');
    } catch (err) {
        console.error("Redis cache invalidation error:", err);
    }
};

exports.createTask = async (req, res) => {
    const { title, description, status } = req.body;
    try {
        const insertStatus = status || 'PENDING';
        const [result] = await pool.query(
            'INSERT INTO tasks (title, description, status, user_id) VALUES (?, ?, ?, ?)',
            [title, description, insertStatus, req.userId]
        );
        await invalidateTaskCache(req.userId);
        res.status(201).json({ id: result.insertId, title, description, status: insertStatus, user_id: req.userId });
    } catch (error) {
        console.error("Create task error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.getTasks = async (req, res) => {
    try {
        const cacheKey = req.userRole === 'ADMIN' ? 'tasks:admin' : `tasks:${req.userId}`;
        
        // Try to get from cache first
        try {
            const cachedTasks = await redisClient.get(cacheKey);
            if (cachedTasks) {
                return res.status(200).json(JSON.parse(cachedTasks));
            }
        } catch (err) {
            console.error("Redis get error:", err);
        }

        let query = 'SELECT * FROM tasks WHERE user_id = ?';
        let queryParams = [req.userId];

        if (req.userRole === 'ADMIN') {
            query = 'SELECT * FROM tasks';
            queryParams = []; // admin sees everything
        }

        const [rows] = await pool.query(query, queryParams);
        
        // Save to cache (expire in 1 min if local caching needed, or keep until invalidated)
        try {
            await redisClient.setEx(cacheKey, 3600, JSON.stringify(rows));
        } catch (err) {
            console.error("Redis set error:", err);
        }
        
        res.status(200).json(rows);
    } catch (error) {
        console.error("Get tasks error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.getTaskById = async (req, res) => {
    const taskId = req.params.id;
    try {
        const [rows] = await pool.query('SELECT * FROM tasks WHERE id = ?', [taskId]);
        if (rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }
        const task = rows[0];

        // Ensure user owns the task unless they are admin
        if (task.user_id !== req.userId && req.userRole !== 'ADMIN') {
            return res.status(403).json({ error: "Access denied" });
        }

        res.status(200).json(task);
    } catch (error) {
        console.error("Get task by id error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.updateTask = async (req, res) => {
    const taskId = req.params.id;
    const { title, description, status } = req.body;
    try {
        // Check task existence and ownership
        const [rows] = await pool.query('SELECT * FROM tasks WHERE id = ?', [taskId]);
        if (rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }
        const task = rows[0];

        if (task.user_id !== req.userId && req.userRole !== 'ADMIN') {
            return res.status(403).json({ error: "Access denied" });
        }

        const updatedTitle = title || task.title;
        const updatedDescription = description !== undefined ? description : task.description;
        const updatedStatus = status || task.status;

        await pool.query(
            'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?',
            [updatedTitle, updatedDescription, updatedStatus, taskId]
        );

        await invalidateTaskCache(task.user_id);
        res.status(200).json({ id: taskId, title: updatedTitle, description: updatedDescription, status: updatedStatus, user_id: task.user_id });
    } catch (error) {
        console.error("Update task error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.deleteTask = async (req, res) => {
    const taskId = req.params.id;
    try {
        // Check task existence and ownership
        const [rows] = await pool.query('SELECT * FROM tasks WHERE id = ?', [taskId]);
        if (rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }
        const task = rows[0];

        if (task.user_id !== req.userId && req.userRole !== 'ADMIN') {
            return res.status(403).json({ error: "Access denied" });
        }

        await pool.query('DELETE FROM tasks WHERE id = ?', [taskId]);

        await invalidateTaskCache(task.user_id);
        res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        console.error("Delete task error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};
