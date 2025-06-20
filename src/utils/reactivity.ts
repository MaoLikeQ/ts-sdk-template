// 全局常量与枚举
const ITERATE_KEY = Symbol("iterate");
const MAP_KEY_ITERATE_KEY = Symbol("map-key-iterate");
const enum TriggerType {
  SET = "SET",
  ADD = "ADD",
  DELETE = "DELETE",
}

// 响应式系统的全局状态
let activeEffect: Function | null = null;
const effectStack: Function[] = [];
const targetMap = new WeakMap<object, Map<any, Set<Function>>>();
let shouldTrack = true;
const reactiveMap = new WeakMap();

// ---- 副作用核心 ----

export function effect(fn: Function, options: { scheduler?: Function } = {}) {
  const _effect = () => {
    if (effectStack.includes(_effect)) {
      return;
    }
    cleanup(_effect);
    try {
      effectStack.push(_effect);
      activeEffect = _effect;
      return fn();
    } finally {
      effectStack.pop();
      activeEffect = effectStack[effectStack.length - 1] || null;
    }
  };
  // @ts-ignore
  _effect.deps = [];
  // @ts-ignore
  _effect.options = options;
  _effect();
}

function cleanup(effectFn: any) {
  for (let i = 0; i < effectFn.deps.length; i++) {
    const deps = effectFn.deps[i];
    deps.delete(effectFn);
  }
  effectFn.deps.length = 0;
}

function track(target: object, key: any) {
  if (!activeEffect || !shouldTrack) return;
  let depsMap = targetMap.get(target);
  if (!depsMap) targetMap.set(target, (depsMap = new Map()));
  let dep = depsMap.get(key);
  if (!dep) depsMap.set(key, (dep = new Set()));
  dep.add(activeEffect);
  // @ts-ignore
  activeEffect.deps.push(dep);
}

function trigger(target: object, key: any, type: TriggerType, newValue?: any) {
  const depsMap = targetMap.get(target);
  if (!depsMap) return;

  const effectsToRun = new Set<Function>();
  const add = (effectsToAdd: Set<Function> | undefined) => {
    if (effectsToAdd) {
      effectsToAdd.forEach((effect) => effectsToRun.add(effect));
    }
  };

  if (type === TriggerType.ADD || type === TriggerType.DELETE) {
    if (target instanceof Map) {
      add(depsMap.get(MAP_KEY_ITERATE_KEY));
    } else {
      add(depsMap.get(ITERATE_KEY));
    }
  }

  if (type === TriggerType.SET) {
    add(depsMap.get(key));
  }

  // Map.set 也会触发这里
  add(depsMap.get(key));

  if (type === TriggerType.ADD && Array.isArray(target)) {
    add(depsMap.get("length"));
  }

  effectsToRun.forEach((effect: any) => {
    if (effect.options.scheduler) {
      effect.options.scheduler(effect);
    } else {
      effect();
    }
  });
}

// ---- 辅助函数 ----

function toRaw(observed: any): any {
  const raw = observed && (observed as any).raw;
  return raw ? toRaw(raw) : observed;
}

// ---- 处理器与拦截器 ----

const baseHandlers: ProxyHandler<any> = {
  get(target, key, receiver) {
    if (key === "raw") return target;
    track(target, key);
    const res = Reflect.get(target, key, receiver);
    if (typeof res === "object" && res !== null) return reactive(res);
    return res;
  },
  set(target, key, value, receiver) {
    const hadKey = Object.prototype.hasOwnProperty.call(target, key);
    const oldValue = (target as any)[key];
    const res = Reflect.set(target, key, value, receiver);

    const type = hadKey ? TriggerType.SET : TriggerType.ADD;
    if (!Object.is(oldValue, value)) {
      trigger(target, key, type, value);
    }
    return res;
  },
  has(target, key) {
    track(target, key);
    return Reflect.has(target, key);
  },
  ownKeys(target) {
    track(target, Array.isArray(target) ? "length" : ITERATE_KEY);
    return Reflect.ownKeys(target);
  },
  deleteProperty(target, key) {
    const hadKey = Object.prototype.hasOwnProperty.call(target, key);
    const res = Reflect.deleteProperty(target, key);
    if (hadKey && res) {
      trigger(target, key, TriggerType.DELETE);
    }
    return res;
  },
};

const collectionHandlers: ProxyHandler<any> = {
  get(target, key, receiver) {
    if (key === "raw") return target;
    if (key === "size") {
      track(target, ITERATE_KEY);
      return Reflect.get(target, key, receiver);
    }
    return collectionInstrumentations[key as string];
  },
};

const collectionInstrumentations: { [key: string]: Function } = {
  add(this: Set<any>, value: any) {
    const target = (this as any).raw;
    const rawValue = toRaw(value);
    const had = target.has(rawValue);
    const res = target.add(rawValue);
    if (!had) trigger(target, value, TriggerType.ADD);
    return res;
  },
  delete(this: Set<any> | Map<any, any>, key: any) {
    const target = (this as any).raw;
    const rawKey = toRaw(key);
    const had = target.has(rawKey);
    const res = target.delete(rawKey);
    if (had) trigger(target, key, TriggerType.DELETE);
    return res;
  },
  has(this: Set<any> | Map<any, any>, key: any) {
    const target = (this as any).raw;
    const rawKey = toRaw(key);
    track(target, rawKey);
    return target.has(rawKey);
  },
  set(this: Map<any, any>, key: any, value: any) {
    const target = (this as any).raw;
    const rawKey = toRaw(key);
    const had = target.has(rawKey);
    const oldValue = target.get(rawKey);
    const rawValue = toRaw(value);
    const res = target.set(rawKey, reactive(value));
    if (!had) {
      trigger(target, rawKey, TriggerType.ADD);
    } else if (!Object.is(oldValue, value)) {
      trigger(target, rawKey, TriggerType.SET);
    }
    return res;
  },
  forEach(this: Map<any, any> | Set<any>, callback: Function) {
    const target = (this as any).raw;
    track(target, ITERATE_KEY);
    target.forEach((value: any, key: any) => {
      callback(reactive(value), reactive(key), this);
    });
  },
  [Symbol.iterator]: iterationMethod,
  entries: iterationMethod,
  keys: keysIterationMethod,
  values: valuesIterationMethod,
};

function iterationMethod(this: Map<any, any> | Set<any>) {
  const target = (this as any).raw;
  const itr = target[Symbol.iterator]();
  track(target, ITERATE_KEY);
  return {
    next() {
      const { value, done } = itr.next();
      return { value: value ? reactive(value) : value, done };
    },
    [Symbol.iterator]() {
      return this;
    },
  };
}
function valuesIterationMethod(this: Map<any, any> | Set<any>) {
  const target = (this as any).raw;
  const itr = target.values();
  track(target, ITERATE_KEY);
  return {
    next() {
      const { value, done } = itr.next();
      return { value: value ? reactive(value) : value, done };
    },
    [Symbol.iterator]() {
      return this;
    },
  };
}
function keysIterationMethod(this: Map<any, any> | Set<any>) {
  const target = (this as any).raw;
  const itr = target.keys();
  track(target, MAP_KEY_ITERATE_KEY);
  return {
    next() {
      const { value, done } = itr.next();
      return { value: value ? reactive(value) : value, done };
    },
    [Symbol.iterator]() {
      return this;
    },
  };
}

// ---- reactive 主函数 ----

export function reactive<T extends object>(target: T): T {
  if ((target as any).raw) return target;
  if (reactiveMap.has(target)) return reactiveMap.get(target);

  const handlers = target instanceof Map || target instanceof Set ? collectionHandlers : baseHandlers;

  const proxy = new Proxy(target, handlers);
  reactiveMap.set(target, proxy);
  return proxy;
}
