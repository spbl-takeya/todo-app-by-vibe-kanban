'use client';

import { Todo, UpdateTodoInput } from '@/types/todo';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onUpdate: (id: string, input: UpdateTodoInput) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

export function TodoList({ todos, onUpdate, onDelete, onToggleComplete }: TodoListProps) {
  const pendingTodos = todos.filter((todo) => todo.status === 'pending');
  const completedTodos = todos.filter((todo) => todo.status === 'completed');

  if (todos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        TODOがありません。新しいTODOを追加してください。
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {pendingTodos.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            未完了 ({pendingTodos.length})
          </h2>
          <div className="space-y-3">
            {pendingTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={onUpdate}
                onDelete={onDelete}
                onToggleComplete={onToggleComplete}
              />
            ))}
          </div>
        </div>
      )}

      {completedTodos.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            完了済み ({completedTodos.length})
          </h2>
          <div className="space-y-3">
            {completedTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={onUpdate}
                onDelete={onDelete}
                onToggleComplete={onToggleComplete}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
