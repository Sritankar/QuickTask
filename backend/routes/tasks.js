import express from 'express';
import { body, query, validationResult } from 'express-validator';
import { supabase } from '../config/supabase.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/',
  [
    query('status').optional().isIn(['Todo', 'In Progress', 'Completed']),
    query('priority').optional().isIn(['Low', 'Medium', 'High']),
    query('search').optional().isString(),
    query('sortBy').optional().isIn(['due_date', 'priority', 'created_at']),
    query('sortOrder').optional().isIn(['asc', 'desc']),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { status, priority, search, sortBy = 'created_at', sortOrder = 'desc' } = req.query;

      let query = supabase
        .from('tasks')
        .select('*')
        .eq('user_id', req.user.id);

      if (status) {
        query = query.eq('status', status);
      }

      if (priority) {
        query = query.eq('priority', priority);
      }

      if (search) {
        query = query.ilike('title', `%${search}%`);
      }

      const ascending = sortOrder === 'asc';
      query = query.order(sortBy, { ascending });

      const { data, error } = await query;

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      res.json({ tasks: data });
    } catch (error) {
      res.status(500).json({ error: 'Server error fetching tasks' });
    }
  }
);

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', id)
      .eq('user_id', req.user.id)
      .maybeSingle();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    if (!data) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ task: data });
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching task' });
  }
});

router.post('/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').optional().isString(),
    body('priority').isIn(['Low', 'Medium', 'High']).withMessage('Priority must be Low, Medium, or High'),
    body('status').optional().isIn(['Todo', 'In Progress', 'Completed']),
    body('due_date').optional().isISO8601(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { title, description, priority, status, due_date } = req.body;

      const taskData = {
        user_id: req.user.id,
        title,
        description: description || '',
        priority,
        status: status || 'Todo',
      };

      if (due_date) {
        taskData.due_date = due_date;
      }

      const { data, error } = await supabase
        .from('tasks')
        .insert([taskData])
        .select()
        .single();

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      res.status(201).json({ message: 'Task created successfully', task: data });
    } catch (error) {
      res.status(500).json({ error: 'Server error creating task' });
    }
  }
);

router.put('/:id',
  [
    body('title').optional().trim().notEmpty(),
    body('description').optional().isString(),
    body('priority').optional().isIn(['Low', 'Medium', 'High']),
    body('status').optional().isIn(['Todo', 'In Progress', 'Completed']),
    body('due_date').optional().isISO8601(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const { title, description, priority, status, due_date } = req.body;

      const updateData = {};
      if (title !== undefined) updateData.title = title;
      if (description !== undefined) updateData.description = description;
      if (priority !== undefined) updateData.priority = priority;
      if (status !== undefined) updateData.status = status;
      if (due_date !== undefined) updateData.due_date = due_date;

      const { data, error } = await supabase
        .from('tasks')
        .update(updateData)
        .eq('id', id)
        .eq('user_id', req.user.id)
        .select()
        .single();

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      if (!data) {
        return res.status(404).json({ error: 'Task not found' });
      }

      res.json({ message: 'Task updated successfully', task: data });
    } catch (error) {
      res.status(500).json({ error: 'Server error updating task' });
    }
  }
);

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)
      .eq('user_id', req.user.id);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error deleting task' });
  }
});

router.get('/stats/dashboard', async (req, res) => {
  try {
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('status, priority')
      .eq('user_id', req.user.id);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    const pendingTasks = tasks.filter(t => t.status !== 'Completed').length;
    const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;

    const priorityDistribution = {
      Low: tasks.filter(t => t.priority === 'Low').length,
      Medium: tasks.filter(t => t.priority === 'Medium').length,
      High: tasks.filter(t => t.priority === 'High').length,
    };

    const completionRate = totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(2) : 0;

    res.json({
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
      priorityDistribution,
      completionRate: parseFloat(completionRate),
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching stats' });
  }
});

export default router;
