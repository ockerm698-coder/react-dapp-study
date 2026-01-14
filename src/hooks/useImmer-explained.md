# useImmer Hook 详细解释

## 📚 目录
1. [什么是 useImmer？](#什么是-useimmer)
2. [为什么需要 useImmer？](#为什么需要-useimmer)
3. [immer 是什么？](#immer-是什么)
4. [useImmer 的实现原理](#useimmer-的实现原理)
5. [使用示例](#使用示例)
6. [对比：useState vs useImmer](#对比usestate-vs-useimmer)
7. [性能优化](#性能优化)

---

## 什么是 useImmer？

`useImmer` 是一个自定义 React Hook，它结合了：
- `useState` - React 的状态管理
- `immer` - 不可变数据结构库

提供了一种更简洁的方式来更新复杂的状态。

---

## 为什么需要 useImmer？

### ❌ 问题：使用 useState 更新复杂对象很麻烦

```tsx
// 假设有这样的状态
const [user, setUser] = useState({
  name: 'Alice',
  profile: {
    age: 25,
    address: {
      city: 'Beijing',
      street: 'Main St'
    }
  },
  hobbies: ['reading', 'coding']
});

// 如果想修改嵌套的 city，需要这样写：
setUser({
  ...user,                    // 展开外层
  profile: {
    ...user.profile,          // 展开 profile
    address: {
      ...user.profile.address, // 展开 address
      city: 'Shanghai'         // 修改 city
    }
  }
});

// 😱 太复杂了！容易出错！
```

### ✅ 解决方案：使用 useImmer

```tsx
const [user, setUser] = useImmer({
  name: 'Alice',
  profile: {
    age: 25,
    address: {
      city: 'Beijing',
      street: 'Main St'
    }
  },
  hobbies: ['reading', 'coding']
});

// 使用 useImmer，可以直接修改：
setUser(draft => {
  draft.profile.address.city = 'Shanghai';  // 直接修改！
});

// 😍 简洁多了！
```

---

## immer 是什么？

immer 是一个 JavaScript 库，核心理念是：

> **"通过修改 draft（草稿），自动生成新的不可变对象"**

### immer 的核心函数：produce

```tsx
import { produce } from 'immer';

// 原始对象
const user = { name: 'Alice', age: 25 };

// 使用 produce 创建新对象
const newUser = produce(user, (draft) => {
  draft.age = 26;  // 直接修改 draft
});

console.log(user);     // { name: 'Alice', age: 25 } ← 原对象不变
console.log(newUser);  // { name: 'Alice', age: 26 } ← 新对象
```

### immer 的工作原理

```
1. produce 接收原对象和一个函数
2. 创建一个 draft（草稿）对象
3. 将 draft 传给你的函数
4. 你直接修改 draft
5. immer 追踪所有修改
6. 自动创建新的不可变对象
```

---

## useImmer 的实现原理

### 代码结构

```tsx
export function useImmer<T>(initialVal: T) {
  // 1️⃣ 使用 useState 存储状态
  const [val, updateVal] = useState(initialVal);

  // 2️⃣ 返回 [状态, 更新函数]
  return [
    val,

    // 3️⃣ 使用 useCallback 缓存更新函数
    useCallback((updater: T | DraftFunction<T>) => {
      if (typeof updater === 'function') {
        // 4️⃣ 如果是函数，使用 immer 的 produce
        updateVal(produce(updater));
      } else {
        // 5️⃣ 如果是值，直接更新
        updateVal(updater);
      }
    }, [])
  ];
}
```

### 执行流程图

```
调用 setUser(draft => { draft.age = 26 })
    ↓
useCallback 中的函数被调用
    ↓
判断 updater 是函数
    ↓
调用 produce(updater)
    ↓
produce 创建 draft
    ↓
执行 draft => { draft.age = 26 }
    ↓
draft.age 被修改为 26
    ↓
produce 生成新的不可变对象
    ↓
调用 updateVal(新对象)
    ↓
useState 更新状态
    ↓
组件重新渲染
```

---

## 使用示例

### 示例 1：更新对象属性

```tsx
interface User {
  name: string;
  age: number;
}

function UserProfile() {
  const [user, setUser] = useImmer<User>({
    name: 'Alice',
    age: 25
  });

  const incrementAge = () => {
    // ✅ 方式 1：使用函数（推荐）
    setUser(draft => {
      draft.age += 1;  // 直接修改
    });

    // ✅ 方式 2：直接传新值
    // setUser({ name: 'Alice', age: 26 });
  };

  return (
    <div>
      <p>{user.name} - {user.age} 岁</p>
      <button onClick={incrementAge}>+1</button>
    </div>
  );
}
```

### 示例 2：更新嵌套对象

```tsx
interface Address {
  city: string;
  street: string;
}

interface User {
  name: string;
  address: Address;
}

function UserForm() {
  const [user, setUser] = useImmer<User>({
    name: 'Bob',
    address: {
      city: 'Beijing',
      street: 'Main St'
    }
  });

  const changeCity = () => {
    setUser(draft => {
      // 直接修改嵌套属性，不需要展开
      draft.address.city = 'Shanghai';
    });
  };

  return (
    <div>
      <p>{user.name} lives in {user.address.city}</p>
      <button onClick={changeCity}>搬到上海</button>
    </div>
  );
}
```

### 示例 3：更新数组

```tsx
function TodoList() {
  const [todos, setTodos] = useImmer<string[]>([
    'Learn React',
    'Learn TypeScript'
  ]);

  const addTodo = () => {
    setTodos(draft => {
      // 直接使用数组方法
      draft.push('Learn immer');
    });
  };

  const removeTodo = (index: number) => {
    setTodos(draft => {
      // 直接使用 splice
      draft.splice(index, 1);
    });
  };

  const updateTodo = (index: number, newText: string) => {
    setTodos(draft => {
      // 直接修改数组元素
      draft[index] = newText;
    });
  };

  return (
    <ul>
      {todos.map((todo, i) => (
        <li key={i}>
          {todo}
          <button onClick={() => removeTodo(i)}>删除</button>
        </li>
      ))}
      <button onClick={addTodo}>添加</button>
    </ul>
  );
}
```

### 示例 4：复杂的嵌套更新

```tsx
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
}

function TodoApp() {
  const [state, setState] = useImmer<TodoState>({
    todos: [
      { id: 1, text: 'Learn React', completed: false },
      { id: 2, text: 'Learn immer', completed: false }
    ],
    filter: 'all'
  });

  const toggleTodo = (id: number) => {
    setState(draft => {
      // 找到要修改的 todo
      const todo = draft.todos.find(t => t.id === id);
      if (todo) {
        // 直接修改
        todo.completed = !todo.completed;
      }
    });
  };

  return (
    <div>
      {state.todos.map(todo => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
          />
          {todo.text}
        </div>
      ))}
    </div>
  );
}
```

---

## 对比：useState vs useImmer

### 场景 1：更新简单值

```tsx
// useState ✅ 简单
const [count, setCount] = useState(0);
setCount(count + 1);

// useImmer ⚠️ 没必要
const [count, setCount] = useImmer(0);
setCount(count + 1);

// 结论：简单值用 useState 就够了
```

### 场景 2：更新浅层对象

```tsx
// useState ✅ 还可以
const [user, setUser] = useState({ name: 'Alice', age: 25 });
setUser({ ...user, age: 26 });

// useImmer ✅ 更清晰
const [user, setUser] = useImmer({ name: 'Alice', age: 25 });
setUser(draft => { draft.age = 26 });

// 结论：都可以，看个人偏好
```

### 场景 3：更新深层嵌套对象

```tsx
// useState ❌ 太复杂
const [data, setData] = useState({
  user: {
    profile: {
      address: {
        city: 'Beijing'
      }
    }
  }
});

setData({
  ...data,
  user: {
    ...data.user,
    profile: {
      ...data.user.profile,
      address: {
        ...data.user.profile.address,
        city: 'Shanghai'
      }
    }
  }
});

// useImmer ✅ 简洁
const [data, setData] = useImmer({
  user: {
    profile: {
      address: {
        city: 'Beijing'
      }
    }
  }
});

setData(draft => {
  draft.user.profile.address.city = 'Shanghai';
});

// 结论：深层嵌套必须用 useImmer！
```

### 场景 4：更新数组

```tsx
// useState ❌ 需要展开
const [todos, setTodos] = useState(['todo1', 'todo2']);
setTodos([...todos, 'todo3']);  // 添加
setTodos(todos.filter((_, i) => i !== 0));  // 删除
setTodos(todos.map((t, i) => i === 0 ? 'new' : t));  // 修改

// useImmer ✅ 直接用数组方法
const [todos, setTodos] = useImmer(['todo1', 'todo2']);
setTodos(draft => { draft.push('todo3') });  // 添加
setTodos(draft => { draft.splice(0, 1) });   // 删除
setTodos(draft => { draft[0] = 'new' });     // 修改

// 结论：数组操作 useImmer 更直观
```

---

## 性能优化

### useCallback 的作用

```tsx
// useImmer 中使用 useCallback
useCallback((updater) => {
  // ...
}, [])  // ← 空依赖数组
```

**为什么这么做？**

```tsx
// 没有 useCallback（❌ 每次渲染都创建新函数）
function useImmerBad<T>(initialVal: T) {
  const [val, updateVal] = useState(initialVal);
  return [
    val,
    (updater) => { /* ... */ }  // ← 每次渲染都是新函数
  ];
}

// 有 useCallback（✅ 函数引用稳定）
function useImmerGood<T>(initialVal: T) {
  const [val, updateVal] = useState(initialVal);
  return [
    val,
    useCallback((updater) => { /* ... */ }, [])  // ← 永远是同一个函数
  ];
}
```

**性能对比：**

```tsx
// 子组件
const Child = memo(({ onUpdate }) => {
  console.log('Child 渲染了');
  return <button onClick={onUpdate}>更新</button>;
});

// 没有 useCallback
function ParentBad() {
  const [user, setUser] = useImmerBad({ name: 'Alice' });
  return <Child onUpdate={() => setUser(d => d.name = 'Bob')} />;
  // ☝️ 每次父组件渲染，Child 都会重新渲染（onUpdate 是新函数）
}

// 有 useCallback
function ParentGood() {
  const [user, setUser] = useImmerGood({ name: 'Alice' });
  const handleUpdate = useCallback(() => {
    setUser(d => d.name = 'Bob');
  }, [setUser]);  // setUser 永远不变
  return <Child onUpdate={handleUpdate} />;
  // ☝️ 父组件渲染，Child 不会重新渲染（onUpdate 引用没变）
}
```

---

## 总结

### 🎯 useImmer 适用场景

✅ **应该使用 useImmer：**
- 状态是复杂的嵌套对象
- 状态是数组，需要频繁增删改
- 状态更新逻辑复杂
- 希望代码更简洁

❌ **不需要 useImmer：**
- 状态是简单的原始值（number, string, boolean）
- 状态是浅层对象，展开操作不复杂
- 项目不想引入额外依赖

### 📊 对比表格

| 特性 | useState | useImmer |
|------|---------|----------|
| **简单值** | ✅ 推荐 | ⚠️ 没必要 |
| **浅层对象** | ✅ 可以 | ✅ 更简洁 |
| **深层嵌套** | ❌ 复杂 | ✅ 推荐 |
| **数组操作** | ⚠️ 需展开 | ✅ 直接修改 |
| **学习成本** | 低 | 中（需要了解 immer） |
| **包大小** | 无 | +15KB（immer） |
| **性能** | 好 | 好（结构共享） |

### 💡 最佳实践

1. **优先使用 useState**，只有在状态复杂时才用 useImmer
2. **团队统一**：要么都用 useState，要么都用 useImmer，避免混用
3. **理解 immer**：确保团队成员都了解 immer 的工作原理
4. **配合 useCallback**：避免不必要的子组件渲染
5. **类型安全**：使用 TypeScript，确保类型正确

---

## 参考资源

- [immer 官方文档](https://immerjs.github.io/immer/)
- [use-immer 库](https://github.com/immerjs/use-immer)
- [React useState 文档](https://react.dev/reference/react/useState)
