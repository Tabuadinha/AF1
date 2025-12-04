import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const URL_BASE_API = 'http://localhost:3000/api/transactions';

type DadosTransacao = {
  _id: string;
  tipo: 'income' | 'expense';
  descricao: string;
  valor: number;
  categoria: string;
  data: Date;
};

type NovoDadosTransacao = Omit<DadosTransacao, '_id' | 'data' >;


@Injectable({ providedIn: 'root' })
export class TransacoesService {
  private http = inject(HttpClient);

  obterTransacoes(): Observable<DadosTransacao[]> {
    return this.http.get<DadosTransacao[]>(URL_BASE_API);
  }

  cadastrarTransacao(dados: NovoDadosTransacao): Observable<DadosTransacao> {
    return this.http.post<DadosTransacao>(URL_BASE_API, dados);
  }

  obterTransacaoPorId(id: string): Observable<DadosTransacao> {
    return this.http.get<DadosTransacao>(`${URL_BASE_API}/${id}`);
  }

  atualizarTransacao(id: string, dados: Partial<NovoDadosTransacao>): Observable<DadosTransacao> {
    return this.http.patch<DadosTransacao>(`${URL_BASE_API}/${id}`, dados);
  }

  excluirTransacao(id: string): Observable<unknown> {
    return this.http.delete(`${URL_BASE_API}/${id}`);
  }
}