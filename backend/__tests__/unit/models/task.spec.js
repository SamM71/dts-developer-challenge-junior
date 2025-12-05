const Task = require('../../../models/task');
const client = require('../../../database/connect')

describe('Task', ()=> {
  beforeEach(() => jest.clearAllMocks());

  describe('class', () => {
    it('exists', () => {
      expect(Task).toBeDefined();
    })

    it('should be an instance of task', () => {
      const data = { task_id: 1, task_name: "Code Review", task_description: "Review code", task_status: "Completed", date_due: '2025-12-07 16:00:00'}
      const task = new Task(data);
      expect(task).toBeInstanceOf(Task);
    })

    it('should contain the correct values', () => {
      const data = { task_id: 1, task_name: "Code Review", task_description: "Review code", task_status: "Completed", date_due: '2025-12-07 16:00:00' }
      const task = new Task(data);

      expect(task.id).toBe(1);
      expect(task.name).toBe('Code Review');
      expect(task.task_description).toBe('Review code');
      expect(task.status).toBe('Completed');
      expect(task.date_due).toBe('2025-12-07 16:00:00');
    })
  })

  describe('create', () => {
    it('resolves with an task on successful db query', async () => {
      let taskData = { task_id: 1, task_name: "Code Review", task_description: "Review code", task_status: "Completed", date_due: '2025-12-07 16:00:00' }
      jest.spyOn(client, 'query')
        .mockResolvedValueOnce({rows: [{...taskData, task_id: 1, available: true, completed: false, post_date: '2023-08-24'}]})

      const result = await Task.create(taskData)
      expect(result).toHaveProperty('id')
      expect(result).toHaveProperty('name')
      expect(result).toHaveProperty('task_description')
      expect(result).toHaveProperty('status')
      expect(result).toHaveProperty('date_due')
    })
    
    it('should throw an error on db query error', async () => {
      jest.spyOn(client, 'query').mockRejectedValue(new Error())

      try {
        await Task.create({})
      } catch (error) {
        expect(error).toBeTruthy()
        expect(error.message).toBe('Unable to create task.')
      }
    })
  })
})