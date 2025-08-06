import { IMessageService } from "./IMessageService";

export function createRateLimitProxy(
  service: IMessageService,
  intervalMs: number
): IMessageService {
  let lastCallTime = 0;

  return new Proxy(service, {
    get(target, prop) {
      if (prop === 'send') {
        return function(message: string) {
          const currentTime = Date.now();
          
          if (currentTime - lastCallTime < intervalMs) {
            console.log('[RateLimit] skipped');
            return;
          }
          
          lastCallTime = currentTime;
          return target.send(message);
        };
      }
      
      // Повертаємо оригінальне значення для інших властивостей
      const value = (target as any)[prop];
      return typeof value === 'function' ? value.bind(target) : value;
    },
  });
}
