// 计算器工具函数示例
export class Calculator {
  // 加法
  add(a: number, b: number): number {
    return a + b;
  }

  // 减法
  subtract(a: number, b: number): number {
    return a - b;
  }

  // 乘法
  multiply(a: number, b: number): number {
    return a * b;
  }

  // 除法
  divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("除数不能为0");
    }
    return a / b;
  }
}

// 异步函数示例：模拟从 API 获取数据
export async function fetchUserData(
  userId: string,
): Promise<{ id: string; name: string }> {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 100));

  if (!userId) {
    throw new Error("用户ID不能为空");
  }

  return {
    id: userId,
    name: `User ${userId}`,
  };
}

// 纯函数示例：格式化金额
export function formatAmount(amount: number, decimals: number = 2): string {
  return amount.toFixed(decimals);
}
