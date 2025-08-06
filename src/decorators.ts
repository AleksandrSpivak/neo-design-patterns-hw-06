// Декоратор для додавання timestamp
export function withTimestamp<This, Args extends [string, ...any[]], Return>(
  originalMethod: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<
    This,
    (this: This, ...args: Args) => Return
  >
): (this: This, ...args: Args) => Return {
  return function (this: This, ...args: Args): Return {
    if (args.length > 0 && typeof args[0] === 'string') {
      const now = new Date();
      const timestamp = now.toISOString()
        .replace('T', ' ')
        .substring(0, 19);
      const modifiedMessage = `[${timestamp}] ${args[0]}` as Args[0];
      const modifiedArgs = [modifiedMessage, ...args.slice(1)] as Args;
      return originalMethod.call(this, ...modifiedArgs);
    }
    return originalMethod.call(this, ...args);
  };
}

// Декоратор для перетворення в верхній регістр
export function uppercase<This, Args extends [string, ...any[]], Return>(
  originalMethod: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<
    This,
    (this: This, ...args: Args) => Return
  >
): (this: This, ...args: Args) => Return {
  return function (this: This, ...args: Args): Return {
    if (args.length > 0 && typeof args[0] === 'string') {
      const uppercaseMessage = args[0].toUpperCase() as Args[0];
      const modifiedArgs = [uppercaseMessage, ...args.slice(1)] as Args;
      return originalMethod.call(this, ...modifiedArgs);
    }
    return originalMethod.call(this, ...args);
  };
}
