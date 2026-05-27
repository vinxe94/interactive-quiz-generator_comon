import { Request, Response } from 'express';
export declare const createQuiz: (req: any, res: Response) => Promise<void>;
export declare const getQuizzes: (req: any, res: Response) => Promise<void>;
export declare const getQuizById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateQuiz: (req: Request, res: Response) => Promise<void>;
export declare const deleteQuiz: (req: Request, res: Response) => Promise<void>;
export declare const exportQuiz: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const importQuiz: (req: any, res: Response) => Promise<void>;
//# sourceMappingURL=quizController.d.ts.map