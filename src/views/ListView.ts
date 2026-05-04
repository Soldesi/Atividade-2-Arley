import { Response } from "express";

export class ListView {
  public static added(res: Response): void {
    res.status(201).json({ mensagem: "Item adicionado na lista." });
  }

  public static removed(res: Response, item: unknown): void {
    res.json({ removido: item });
  }

  public static removedAt(res: Response, item: unknown, index: number): void {
    res.json({ removido: item, indice: index });
  }

  public static foundAt(res: Response, item: unknown, index: number): void {
    res.json({ indice: index, item });
  }

  public static peeked(res: Response, item: unknown): void {
    res.json({ ultimo: item });
  }

  public static all(res: Response, id: number, name: string, size: number, items: unknown[]): void {
    res.json({
      estrutura: { id, name },
      tamanho: size,
      itens: items,
    });
  }

  public static cleared(res: Response): void {
    res.json({ mensagem: "Lista limpa com sucesso." });
  }

  public static missingItem(res: Response): void {
    res.status(400).json({ erro: "Informe o campo 'item' no corpo da requisição." });
  }

  public static empty(res: Response): void {
    res.status(404).json({ erro: "A lista está vazia." });
  }

  public static invalidIndex(res: Response, context: "consulta" | "remoção"): void {
    res.status(404).json({ erro: `Índice inválido para ${context}.` });
  }

  public static invalidIndexParam(res: Response): void {
    res.status(400).json({ erro: "O parâmetro index deve ser um número." });
  }
}
