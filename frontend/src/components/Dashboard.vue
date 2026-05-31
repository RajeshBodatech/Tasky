<template>
  <div class="page">
    <header class="hero">
      <div class="icon-box">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5"></path>
          <path d="m9 11 3 3L22 4"></path>
        </svg>
      </div>
      <div class="tasky">
        <h1>Tasky</h1>
        <p>Stay organised, stay productive</p>
      </div>
      <div class="logout">
        <h3>{{ userEmail || 'You' }}</h3>
        <i class="fas fa-sign-out-alt logout-icon" @click="logout"></i>
      </div>
    </header>

    <section class="input-section">
      <input
        type="text"
        v-model="newTitle"
        placeholder="Add a new task..."
        @keyup.enter="addTask"
      />
      <button :disabled="creating" @click="addTask">
        {{ creating ? 'Adding...' : 'Add' }}
      </button>
    </section>

    <p v-if="error" class="error">{{ error }}</p>

    <section class="task-list" v-if="tasks.length">
      <div class="task-row" v-for="task in tasks" :key="task.id">
        <div class="task-text">
          <input
            v-if="editingId === task.id"
            v-model="editTitle"
            class="edit-input"
          />
          <span v-else>{{ task.title }} - {{ new Date(task.createdAt).toLocaleString() }}</span>
        </div>
        <div class="actions">
          <template v-if="editingId === task.id">
            <button class="secondary" @click="saveEdit(task)" :disabled="saving">
              {{ saving ? 'Saving...' : 'Save' }}
            </button>
            <button class="ghost" @click="cancelEdit">Cancel</button>
          </template>
          <template v-else>
            <button class="secondary" @click="startEdit(task)">Edit</button>
            <button class="danger" @click="deleteTask(task)" :disabled="deletingId === task.id">
              {{ deletingId === task.id ? 'Deleting...' : 'Delete' }}
            </button>
          </template>
        </div>
      </div>
    </section>

    <p v-else class="empty">No tasks yet. Add your first one.</p>
  </div>
</template>

<script>
export default {
  name: 'Dashboard',
  data() {
    return {
      tasks: [],
      newTitle: '',
      editingId: null,
      editTitle: '',
      creating: false,
      saving: false,
      deletingId: null,
      loading: false,
      error: '',
      userEmail: ''
    };
  },
  created() {
    const stored = localStorage.getItem('user');
    try {
      if (stored) {
        const user = JSON.parse(stored);
        this.userEmail = user.emailAddress || user.email || '';
      }
    } catch (err) {
      console.error('Error parsing user data:', err);
      this.userEmail = '';
    }
    this.loadTasks();
  },
  methods: {
    async loadTasks() {
      this.loading = true;
      this.error = '';
      try {
        const res = await fetch('http://localhost:1337/api/v1/tasks', {
          credentials: 'include',
          headers: { 
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + localStorage.getItem('token')
                }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Could not fetch tasks');
        this.tasks = data;
      } catch (err) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    },
    async addTask() {
      if (!this.newTitle.trim()) return;
      this.creating = true;
      this.error = '';
      try {
        const res = await fetch('http://localhost:1337/api/v1/tasks', {
          credentials: 'include',
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json' ,
            'Authorization': 'Bearer ' + localStorage.getItem('token')
          },
          body: JSON.stringify({ title: this.newTitle.trim() })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Could not create task');
        this.tasks.push(data);
        this.newTitle = '';
      } catch (err) {
        this.error = err.message;
      } finally {
        this.creating = false;
      }
    },
    startEdit(task) {
      this.editingId = task.id;
      this.editTitle = task.title;
    },
    cancelEdit() {
      this.editingId = null;
      this.editTitle = '';
    },
    async saveEdit(task) {
      if (!this.editTitle.trim()) return;
      this.saving = true;
      this.error = '';
      try {
        const res = await fetch(`http://localhost:1337/api/v1/tasks/${task.id}`, {
          method: 'PUT',
          credentials: 'include',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
          },
          body: JSON.stringify({ title: this.editTitle.trim() })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Could not update task');
        this.tasks = this.tasks.map(t => (t.id === task.id ? data : t));
        this.cancelEdit();
      } catch (err) {
        this.error = err.message;
      } finally {
        this.saving = false;
      }
    },
    async deleteTask(task) {
      this.deletingId = task.id;
      this.error = '';
      try {
        const res = await fetch(`http://localhost:1337/api/v1/tasks/${task.id}`, {
          method: 'DELETE',
          credentials: 'include',
           headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
          },
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || 'Could not delete task');
        }
        this.tasks = this.tasks.filter(t => t.id !== task.id);
      } catch (err) {
        this.error = err.message;
      } finally {
        this.deletingId = null;
      }
    },
    logout() {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      this.$router.push('/signin');
    }
  }
};
</script>

<style scoped>
.page { padding: 32px 24px; max-width: 960px; margin: 0 auto; }
.hero { display: flex; align-items: center; position: relative; }
.icon-box {
  width: 48px; height: 48px; background-color: #dc4d1a; border-radius: 16px;
  display: flex; align-items: center; justify-content: center; margin-right: 16px;
}
.tasky h1 { margin: 0; }
.tasky p { margin: 4px 0 0; color: gray; }
.logout {
  display: flex; align-items: center; position: absolute; right: 0; top: 0;
}
.logout h3 { font-size: 15px; color: gray; margin: 0; }
.logout-icon { margin-left: 10px; font-size: 18px; color: gray; cursor: pointer; }
.input-section {
  margin-top: 32px; display: flex; gap: 12px; align-items: center;
}
.input-section input {
  flex: 1; height: 48px; font-size: 16px; border-radius: 12px; border: 1px solid #e5e7eb;
  padding: 0 14px; box-shadow: 0 6px 16px rgba(0,0,0,0.08);
}
.input-section button {
  width: 110px; height: 48px; border-radius: 12px; border: none;
  background-color: #dc4d1a; color: white; font-size: 16px; cursor: pointer;
  box-shadow: 0 6px 16px rgba(0,0,0,0.12);
}
.task-list { margin-top: 24px; display: grid; gap: 12px; }
.task-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 16px; border: 1px solid #e5e7eb; border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
}
.task-text { flex: 1; }
.task-text span { font-size: 16px; }
.edit-input {
  width: 100%; border: 1px solid #e5e7eb; border-radius: 8px; padding: 8px 10px;
}
.actions { display: flex; gap: 8px; }
.actions button {
  height: 36px; border-radius: 10px; border: none; padding: 0 12px; cursor: pointer;
}
.actions .secondary { background: #eef2ff; color: #1f2937; }
.actions .danger { background: #fee2e2; color: #b91c1c; }
.actions .ghost { background: #f5f5f5; color: #4b5563; }
.error { color: #b91c1c; margin-top: 12px; }
.empty { color: gray; margin-top: 16px; }
@media (max-width: 768px) {
  .hero { flex-direction: column; align-items: flex-start; gap: 10px; }
  .logout { position: static; }
  .input-section { flex-direction: column; }
  .input-section button { width: 100%; }
}
</style>