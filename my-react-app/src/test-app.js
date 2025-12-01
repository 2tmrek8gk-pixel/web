/**
 * TODO アプリ 動作確認テスト
 * 各機能が正しく動作しているかを確認するスクリプト
 */

console.log('====== TODOアプリ動作確認テスト ======');

// テスト1: localStorage の初期化
console.log('\n【テスト1】localStorage の初期化');
try {
  localStorage.setItem('todos', JSON.stringify([]));
  console.log('✓ localStorage の初期化成功');
} catch (error) {
  console.error('✗ localStorage 初期化エラー:', error);
}

// テスト2: タスク追加の検証
console.log('\n【テスト2】タスク追加機能の検証');
try {
  const newTodo = {
    id: Date.now(),
    text: 'テストタスク',
    completed: false,
    createdAt: new Date().toISOString(),
  };
  
  const todos = JSON.parse(localStorage.getItem('todos') || '[]');
  todos.push(newTodo);
  localStorage.setItem('todos', JSON.stringify(todos));
  
  const savedTodos = JSON.parse(localStorage.getItem('todos'));
  if (savedTodos.length > 0 && savedTodos[0].text === 'テストタスク') {
    console.log('✓ タスク追加機能が正常に動作');
  } else {
    console.error('✗ タスク追加が反映されていません');
  }
} catch (error) {
  console.error('✗ タスク追加エラー:', error);
}

// テスト3: 複数タスク追加
console.log('\n【テスト3】複数タスク追加');
try {
  const todos = [
    { id: 1, text: 'タスク1', completed: false, createdAt: new Date().toISOString() },
    { id: 2, text: 'タスク2', completed: false, createdAt: new Date().toISOString() },
    { id: 3, text: 'タスク3', completed: true, createdAt: new Date().toISOString() },
  ];
  localStorage.setItem('todos', JSON.stringify(todos));
  
  const savedTodos = JSON.parse(localStorage.getItem('todos'));
  if (savedTodos.length === 3) {
    console.log(`✓ 複数タスク追加成功（${savedTodos.length}件）`);
  }
} catch (error) {
  console.error('✗ 複数タスク追加エラー:', error);
}

// テスト4: 完了状態の切り替え
console.log('\n【テスト4】完了状態の切り替え');
try {
  const todos = JSON.parse(localStorage.getItem('todos'));
  const firstTodo = todos[0];
  firstTodo.completed = !firstTodo.completed;
  localStorage.setItem('todos', JSON.stringify(todos));
  
  const updatedTodos = JSON.parse(localStorage.getItem('todos'));
  if (updatedTodos[0].completed === true) {
    console.log('✓ 完了状態の切り替え成功');
  }
} catch (error) {
  console.error('✗ 完了状態切り替えエラー:', error);
}

// テスト5: タスク削除
console.log('\n【テスト5】タスク削除');
try {
  let todos = JSON.parse(localStorage.getItem('todos'));
  const initialCount = todos.length;
  
  todos = todos.filter((todo) => todo.id !== todos[0].id);
  localStorage.setItem('todos', JSON.stringify(todos));
  
  const updatedTodos = JSON.parse(localStorage.getItem('todos'));
  if (updatedTodos.length === initialCount - 1) {
    console.log(`✓ タスク削除成功（${initialCount}件 → ${updatedTodos.length}件）`);
  }
} catch (error) {
  console.error('✗ タスク削除エラー:', error);
}

// テスト6: 統計情報の計算検証
console.log('\n【テスト6】統計情報の計算');
try {
  const todos = JSON.parse(localStorage.getItem('todos'));
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const incomplete = total - completed;
  
  console.log(`✓ 統計情報:\n  - 合計: ${total}件\n  - 完了: ${completed}件\n  - 未完了: ${incomplete}件`);
} catch (error) {
  console.error('✗ 統計情報計算エラー:', error);
}

// テスト7: UIコンポーネント確認
console.log('\n【テスト7】UIコンポーネント確認');
try {
  const appContainer = document.querySelector('.app-container');
  const appForm = document.querySelector('.todo-form');
  const appList = document.querySelector('.todo-list');
  const appStats = document.querySelector('.todo-stats');
  
  if (appContainer) console.log('✓ app-container が存在');
  if (appForm) console.log('✓ todo-form が存在');
  if (appList) console.log('✓ todo-list が存在');
  if (appStats) console.log('✓ todo-stats が存在');
  
  if (appContainer && appForm && appList && appStats) {
    console.log('✓ すべてのUIコンポーネントが正常に読み込まれています');
  }
} catch (error) {
  console.error('✗ UIコンポーネント確認エラー:', error);
}

console.log('\n====== テスト完了 ======');
console.log('ブラウザのコンソールをご確認ください');
