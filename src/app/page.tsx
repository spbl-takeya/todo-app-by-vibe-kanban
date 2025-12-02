'use client';

import { useTodos } from '@/hooks/useTodos';
import { TodoForm } from '@/components/TodoForm';
import { TodoList } from '@/components/TodoList';

export default function Home() {
  const { todos, addTodo, updateTodo, deleteTodo, toggleComplete } = useTodos();

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto py-8 px-4">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">TODOアプリ</h1>
          <p className="text-gray-600 mt-2">AIアシスト機能付きタスク管理</p>
        </header>

        <div className="space-y-6">
          <TodoForm onSubmit={addTodo} />
          <TodoList
            todos={todos}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
            onToggleComplete={toggleComplete}
          />
        </div>
      </div>
    </div>
  );
}
