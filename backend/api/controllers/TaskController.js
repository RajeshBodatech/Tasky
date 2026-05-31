module.exports = {
  async find(req, res) {
    try {
      const tasks = await Task.find({ userId: req.me.id });
      return res.ok(tasks);
    } catch (err) {
      sails.log.error(err);
      return res.serverError({ message: 'Could not fetch tasks' });
    }
  },

  async create(req, res) {
    try {
      const { title } = req.body;
      if (!title) return res.badRequest({ message: 'Title required' });

      const task = await Task.create({ title, userId: req.me.id }).fetch();
      return res.ok(task);
    } catch (err) {
      sails.log.error(err);
      return res.serverError({ message: 'Could not create task' });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { title } = req.body;
      if (!title) return res.badRequest({ message: 'Title required' });

      const task = await Task.updateOne({ id, userId: req.me.id }).set({ title });
      if (!task) return res.notFound({ message: 'Task not found' });
      
      return res.ok(task);
    } catch (err) {
      sails.log.error(err);
      return res.serverError({ message: 'Could not update task' });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const task = await Task.destroyOne({ id, userId: req.me.id });
      if (!task) return res.notFound({ message: 'Task not found' });
      
      return res.ok();
    } catch (err) {
      sails.log.error(err);
      return res.serverError({ message: 'Could not delete task' });
    }
  }
};