import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { create, type StateCreator } from 'zustand';

interface LogEntry {
  id: number;
  time: string;
  prevState: string;
  nextState: string;
}

interface LogState {
  logs: LogEntry[];
}

interface LogActions {
  addLog: (log: Omit<LogEntry, 'id'>) => void;
  clearLogs: () => void;
}

const useLogStore = create<LogState & LogActions>()((set) => ({
  logs: [],
  addLog: (log) =>
    set((state) => ({
      logs: [{ ...log, id: (state.logs[0]?.id ?? 0) + 1 }, ...state.logs].slice(0, 8),
    })),
  clearLogs: () => set({ logs: [] }),
}));

function logger<T>(storeCreator: StateCreator<T>): StateCreator<T> {
  return (set, get, api) => {
    api.subscribe((nextState, prevState) => {
      const time = new Date().toLocaleTimeString('id-ID');

      console.log(`${time} prevState:`, prevState);
      console.log(`${time} nextState:`, nextState);

      useLogStore.getState().addLog({
        time,
        prevState: JSON.stringify(prevState),
        nextState: JSON.stringify(nextState),
      });
    });

    return storeCreator(set, get, api);
  };
}

interface TaskState {
  totalTasks: number;
  completedTasks: number;
}

interface TaskActions {
  addTask: () => void;
  completeTask: () => void;
  resetTasks: () => void;
}

type TaskStore = TaskState & TaskActions;

const useTaskStore = create<TaskStore>()(
  logger((set) => ({
    totalTasks: 0,
    completedTasks: 0,
    addTask: () => set((state) => ({ totalTasks: state.totalTasks + 1 })),
    completeTask: () =>
      set((state) => {
        if (state.completedTasks >= state.totalTasks) return state;
        return { completedTasks: state.completedTasks + 1 };
      }),
    resetTasks: () => set({ totalTasks: 0, completedTasks: 0 }),
  }))
);

function TaskPanel() {
  const totalTasks = useTaskStore((state) => state.totalTasks);
  const completedTasks = useTaskStore((state) => state.completedTasks);
  const addTask = useTaskStore((state) => state.addTask);
  const completeTask = useTaskStore((state) => state.completeTask);
  const resetTasks = useTaskStore((state) => state.resetTasks);

  return (
    <Card>
      <CardTitle>Task Counter</CardTitle>
      <p className="mb-3 text-2xl font-bold">
        {completedTasks} / {totalTasks} selesai
      </p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={addTask}>Tambah Task</Button>
        <Button variant="secondary" onClick={completeTask}>
          Selesaikan 1 Task
        </Button>
        <Button variant="outline" onClick={resetTasks}>
          Reset
        </Button>
      </div>
    </Card>
  );
}

function ActivityLog() {
  const logs = useLogStore((state) => state.logs);
  const clearLogs = useLogStore((state) => state.clearLogs);

  return (
    <Card>
      <div className="flex items-center justify-between">
        <CardTitle>Activity Log</CardTitle>
        <Button variant="outline" onClick={clearLogs}>
          Hapus Log
        </Button>
      </div>

      {logs.length === 0 ? (
        <p className="text-sm text-muted-foreground">Belum ada perubahan state.</p>
      ) : (
        <ul className="space-y-2">
          {logs.map((log) => (
            <li key={log.id} className="rounded-lg bg-muted p-2 font-mono text-xs break-all">
              <p className="font-bold">
                #{log.id} · {log.time}
              </p>
              <p>prev: {log.prevState}</p>
              <p>next: {log.nextState}</p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export default function MiddlewareLogging() {
  return (
    <div className="space-y-4">
      <TaskPanel />
      <ActivityLog />
    </div>
  );
}
