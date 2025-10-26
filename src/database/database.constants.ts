import { Inject } from '@nestjs/common';

export const DRIZZLE_DB = Symbol('DRIZZLE_DB');

export const InjectDrizzle = () => Inject(DRIZZLE_DB);
