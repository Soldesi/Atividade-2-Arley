import { Response } from "express";

export class StackView {
  public static added(res: Response): void {
    res.status(201).json({ mensagem: "Item adicionado na pilha." });
  }

  public static removed(res: Response, item: unknown): void {
    res.json({ removido: item });
  }

  public static peeked(res: Response, item: unknown): void {
    res.json({ topo: item });
  }

  public static all(res: Response, id: number, name: string, size: number, items: unknown[]): void {
    res.json({
      estrutura: { id, name },
      tamanho: size,
      itens: items,
    });
  }

  public static cleared(res: Response): void {
    res.json({ mensagem: "Pilha limpa com sucesso." });
  }

  public static missingItem(res: Response): void {
    res.status(400).json({ erro: "Informe o campo 'item' no corpo da requisição." });
  }

  public static empty(res: Response): void {
    res.status(404).json({ erro: "A pilha está vazia." });
  }
}
