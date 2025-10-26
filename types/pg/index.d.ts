declare module 'pg' {
  import { EventEmitter } from 'node:events';
  import { ConnectionOptions } from 'node:tls';

  export interface PoolConfig {
    host?: string;
    port?: number;
    user?: string;
    password?: string;
    database?: string;
    ssl?: boolean | ConnectionOptions;
  }

  export class Pool extends EventEmitter {
    constructor(config?: PoolConfig);
    end(): Promise<void>;
  }
}
