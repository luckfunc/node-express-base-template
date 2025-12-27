import type { Request, Response } from 'express';

export const listExamples = (_req: Request, res: Response): void => {
  res.json({
    data: [{ id: 1, name: 'example' }],
  });
};

export const createExample = (req: Request, res: Response): void => {
  const { name } = req.body;

  res.status(201).json({
    data: { id: Date.now(), name },
  });
};
