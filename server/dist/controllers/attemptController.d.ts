import { Request, Response } from 'express';
export declare const startAttempt: (req: any, res: Response) => Promise<void>;
export declare const submitAttempt: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getAttempts: (req: any, res: Response) => Promise<void>;
//# sourceMappingURL=attemptController.d.ts.map