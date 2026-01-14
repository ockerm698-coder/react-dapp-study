// ============================================
// Jest 测试文件经典示例 - 包含详细注释
// ============================================

// 导入要测试的函数和类
// 这些是我们编写的源代码，需要在测试中验证它们的功能
import { Calculator, fetchUserData, formatAmount } from '../../src/utils/calculator';

// ============================================
// 1. 基础测试套件 (Test Suite)
// ============================================

// describe() 用于创建一个测试套件，将相关的测试用例组织在一起
// 第一个参数是测试套件的名称，第二个参数是包含所有测试用例的回调函数
describe('Calculator 类测试', () => {

  // 定义一个变量用于存储 Calculator 实例
  // 这个变量会在多个测试用例中使用
  let calculator: Calculator;

  // ============================================
  // 2. 生命周期钩子 (Lifecycle Hooks)
  // ============================================

  // beforeEach() 在每个测试用例执行之前运行
  // 用于设置测试环境，确保每个测试都有一个干净的状态
  beforeEach(() => {
    // 在每个测试前创建一个新的 Calculator 实例
    calculator = new Calculator();
    // 可以在这里添加其他初始化逻辑
    console.log('测试开始前准备...');
  });

  // afterEach() 在每个测试用例执行之后运行
  // 用于清理测试环境，比如重置模拟对象、清除定时器等
  afterEach(() => {
    // 清理工作
    console.log('测试结束后清理...');
  });

  // beforeAll() 在所有测试用例执行之前运行一次
  // 用于执行耗时的设置操作，比如连接数据库
  beforeAll(() => {
    console.log('所有测试开始前执行一次');
  });

  // afterAll() 在所有测试用例执行之后运行一次
  // 用于清理全局资源，比如关闭数据库连接
  afterAll(() => {
    console.log('所有测试结束后执行一次');
  });

  // ============================================
  // 3. 基础测试用例 (Test Cases)
  // ============================================

  // test() 或 it() 用于定义一个测试用例
  // 第一个参数是测试用例的描述，第二个参数是测试逻辑
  test('应该正确执行加法运算', () => {
    // Arrange (准备) - 设置测试数据
    const a = 5;
    const b = 3;

    // Act (执行) - 执行要测试的操作
    const result = calculator.add(a, b);

    // Assert (断言) - 验证结果是否符合预期
    // expect() 创建一个断言，toBe() 是匹配器，用于比较值
    expect(result).toBe(8);
  });

  // it() 是 test() 的别名，功能完全相同
  // 使用 it() 可以让测试描述读起来更自然（it should...）
  it('应该正确执行减法运算', () => {
    const result = calculator.subtract(10, 4);
    // 验证结果等于 6
    expect(result).toBe(6);
  });

  // ============================================
  // 4. 常用匹配器 (Matchers)
  // ============================================

  test('应该正确执行乘法运算 - 使用不同的匹配器', () => {
    const result = calculator.multiply(4, 5);

    // toBe() - 用于比较基本类型（数字、字符串、布尔值）
    expect(result).toBe(20);

    // toEqual() - 用于深度比较对象或数组（这里演示用，实际数字用 toBe 就够了）
    expect(result).toEqual(20);

    // toBeGreaterThan() - 验证数字大于某个值
    expect(result).toBeGreaterThan(15);

    // toBeLessThan() - 验证数字小于某个值
    expect(result).toBeLessThan(25);

    // toBeGreaterThanOrEqual() - 大于或等于
    expect(result).toBeGreaterThanOrEqual(20);

    // toBeLessThanOrEqual() - 小于或等于
    expect(result).toBeLessThanOrEqual(20);
  });

  // ============================================
  // 5. 异常处理测试
  // ============================================

  test('除以0时应该抛出错误', () => {
    // toThrow() - 验证函数是否抛出异常
    // 注意：必须将函数调用包装在另一个函数中
    expect(() => {
      calculator.divide(10, 0);
    }).toThrow();

    // toThrow() 可以接受参数来验证错误消息
    expect(() => {
      calculator.divide(10, 0);
    }).toThrow('除数不能为0');

    // 也可以使用正则表达式匹配错误消息
    expect(() => {
      calculator.divide(10, 0);
    }).toThrow(/除数/);
  });

  test('正常除法运算', () => {
    const result = calculator.divide(10, 2);
    expect(result).toBe(5);

    // toBeCloseTo() - 用于浮点数比较（避免精度问题）
    const floatResult = calculator.divide(10, 3);
    expect(floatResult).toBeCloseTo(3.333, 2); // 精确到小数点后2位
  });
});

// ============================================
// 6. 异步测试 (Async Tests)
// ============================================

describe('异步函数测试', () => {

  // 方法1：使用 async/await
  test('应该成功获取用户数据 - async/await', async () => {
    // 等待异步函数完成
    const userData = await fetchUserData('123');

    // 验证返回的数据结构
    expect(userData).toEqual({
      id: '123',
      name: 'User 123'
    });

    // toHaveProperty() - 验证对象是否包含某个属性
    expect(userData).toHaveProperty('id');
    expect(userData).toHaveProperty('name');

    // 验证属性值
    expect(userData.id).toBe('123');
  });

  // 方法2：使用 Promise 的 then/catch
  test('应该成功获取用户数据 - Promise', () => {
    // 返回 Promise，Jest 会等待它完成
    return fetchUserData('456').then(userData => {
      expect(userData.name).toBe('User 456');
    });
  });

  // 测试异步函数抛出错误
  test('用户ID为空时应该抛出错误', async () => {
    // rejects - 用于测试 Promise 被拒绝的情况
    await expect(fetchUserData('')).rejects.toThrow('用户ID不能为空');
  });

  // resolves - 用于测试 Promise 成功的情况
  test('应该成功解析 Promise', async () => {
    await expect(fetchUserData('789')).resolves.toEqual({
      id: '789',
      name: 'User 789'
    });
  });
});

// ============================================
// 7. 字符串和数组测试
// ============================================

describe('formatAmount 函数测试', () => {

  test('应该正确格式化金额', () => {
    const result = formatAmount(123.456, 2);

    // 验证字符串相等
    expect(result).toBe('123.46');

    // toMatch() - 使用正则表达式匹配字符串
    expect(result).toMatch(/^\d+\.\d{2}$/);

    // toContain() - 验证字符串是否包含子串
    expect(result).toContain('.');
  });

  test('应该使用默认小数位数', () => {
    const result = formatAmount(100);
    expect(result).toBe('100.00');
  });

  test('数组测试示例', () => {
    const numbers = [1, 2, 3, 4, 5];

    // toContain() - 验证数组是否包含某个元素
    expect(numbers).toContain(3);

    // toHaveLength() - 验证数组长度
    expect(numbers).toHaveLength(5);

    // toEqual() - 验证数组内容完全相同
    expect(numbers).toEqual([1, 2, 3, 4, 5]);
  });
});

// ============================================
// 8. 真值测试 (Truthiness)
// ============================================

describe('真值匹配器测试', () => {

  test('null 和 undefined 测试', () => {
    const n = null;
    const u = undefined;

    // toBeNull() - 验证值为 null
    expect(n).toBeNull();

    // toBeUndefined() - 验证值为 undefined
    expect(u).toBeUndefined();

    // toBeDefined() - 验证值已定义（不是 undefined）
    expect(n).toBeDefined();

    // toBeFalsy() - 验证值为假值（false, 0, '', null, undefined, NaN）
    expect(n).toBeFalsy();
    expect(0).toBeFalsy();
    expect('').toBeFalsy();

    // toBeTruthy() - 验证值为真值（非假值）
    expect(1).toBeTruthy();
    expect('hello').toBeTruthy();
    expect({}).toBeTruthy();
  });
});

// ============================================
// 9. 对象测试
// ============================================

describe('对象匹配器测试', () => {

  test('对象相等性测试', () => {
    const user = {
      id: '1',
      name: 'John',
      age: 30
    };

    // toEqual() - 深度比较对象
    expect(user).toEqual({
      id: '1',
      name: 'John',
      age: 30
    });

    // toMatchObject() - 验证对象是否包含指定属性
    expect(user).toMatchObject({
      name: 'John',
      age: 30
    });

    // toHaveProperty() - 验证对象是否有某个属性
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('age', 30);
  });
});

// ============================================
// 10. 分组和跳过测试
// ============================================

describe('测试分组和控制', () => {

  // test.skip() - 跳过这个测试
  test.skip('这个测试会被跳过', () => {
    expect(true).toBe(false); // 不会执行
  });

  // test.only() - 只运行这个测试（调试时使用）
  // 注意：使用后记得删除，否则其他测试不会运行
  // test.only('只运行这个测试', () => {
  //   expect(true).toBe(true);
  // });

  // 嵌套的 describe 块
  describe('嵌套测试组', () => {
    test('嵌套测试示例', () => {
      expect(2 + 2).toBe(4);
    });
  });
});

// ============================================
// 11. Mock 函数测试
// ============================================

describe('Mock 函数测试', () => {

  test('mock 函数基础用法', () => {
    // jest.fn() 创建一个 mock 函数
    const mockCallback = jest.fn(x => x + 1);

    // 调用 mock 函数
    const result1 = mockCallback(1);
    const result2 = mockCallback(2);

    // 验证函数被调用
    expect(mockCallback).toHaveBeenCalled();

    // toHaveBeenCalledTimes() - 验证函数被调用的次数
    expect(mockCallback).toHaveBeenCalledTimes(2);

    // toHaveBeenCalledWith() - 验证函数被调用时的参数
    expect(mockCallback).toHaveBeenCalledWith(1);
    expect(mockCallback).toHaveBeenCalledWith(2);

    // toHaveBeenNthCalledWith() - 验证第 n 次调用的参数
    expect(mockCallback).toHaveBeenNthCalledWith(1, 1);
    expect(mockCallback).toHaveBeenNthCalledWith(2, 2);

    // 验证返回值
    expect(result1).toBe(2);
    expect(result2).toBe(3);
  });

  test('mock 函数返回值', () => {
    const mock = jest.fn();

    // mockReturnValue() - 设置 mock 函数的返回值
    mock.mockReturnValue(42);
    expect(mock()).toBe(42);

    // mockReturnValueOnce() - 设置一次性返回值
    mock.mockReturnValueOnce('first');
    mock.mockReturnValueOnce('second');
    expect(mock()).toBe('first');
    expect(mock()).toBe('second');
    expect(mock()).toBe(42); // 回到默认返回值
  });

  test('mock 实现', () => {
    const mock = jest.fn();

    // mockImplementation() - 设置 mock 函数的实现
    mock.mockImplementation(x => x * 2);
    expect(mock(5)).toBe(10);

    // mockImplementationOnce() - 设置一次性实现
    mock.mockImplementationOnce(x => x + 1);
    expect(mock(5)).toBe(6);
    expect(mock(5)).toBe(10); // 回到默认实现
  });
});

// ============================================
// 12. 定时器测试
// ============================================

describe('定时器测试', () => {

  // 在测试前启用假定时器
  beforeEach(() => {
    // useFakeTimers() - 使用 Jest 的假定时器
    jest.useFakeTimers();
  });

  // 在测试后恢复真实定时器
  afterEach(() => {
    // useRealTimers() - 恢复真实定时器
    jest.useRealTimers();
  });

  test('setTimeout 测试', () => {
    const callback = jest.fn();

    // 设置一个 1000ms 的定时器
    setTimeout(callback, 1000);

    // 验证回调还没有被调用
    expect(callback).not.toHaveBeenCalled();

    // runAllTimers() - 快进所有定时器
    jest.runAllTimers();

    // 验证回调已被调用
    expect(callback).toHaveBeenCalledTimes(1);
  });

  test('advanceTimersByTime 测试', () => {
    const callback = jest.fn();

    setTimeout(callback, 1000);

    // advanceTimersByTime() - 快进指定时间（毫秒）
    jest.advanceTimersByTime(500);
    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(500);
    expect(callback).toHaveBeenCalled();
  });
});

// ============================================
// 总结：Jest 测试最佳实践
// ============================================

/*
1. 测试文件命名：使用 .test.ts 或 .spec.ts 后缀
2. 测试描述清晰：描述应该说明测试的意图
3. AAA 模式：Arrange（准备）、Act（执行）、Assert（断言）
4. 一个测试一个断言：尽量让每个测试只验证一件事
5. 使用生命周期钩子：避免重复代码
6. Mock 外部依赖：隔离被测试的代码
7. 测试边界条件：包括正常情况、边界情况和异常情况
8. 保持测试独立：测试之间不应该相互依赖
9. 快速运行：避免使用真实的网络请求、数据库等
10. 持续维护：测试代码也需要重构和维护
*/
