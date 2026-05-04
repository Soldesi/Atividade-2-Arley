import { Response } from "express";

interface StructureInfo {
  id: number;
  name: string;
  tamanho: number;
  tipo: string;
}

export class StatsView {
  public static stats(res: Response, total: number, estruturas: StructureInfo[]): void {
    res.json({
      totalEstruturasCriadas: total,
      estruturas,
    });
  }
}
