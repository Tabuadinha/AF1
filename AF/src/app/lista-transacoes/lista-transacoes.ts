import { ChangeDetectionStrategy, Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransacoesService } from '../transacoes.service'; 
import { finalize } from 'rxjs';
import { CurrencyPipe } from '@angular/common';
import { DatePipe } from '@angular/common';

type DadosTransacao = { _id: string; tipo: 'income' | 'expense'; descricao: string; valor: number; categoria: string; data: Date; };


@Component({
  selector: 'app-lista-transacoes',
  imports: [CommonModule, FormsModule, CurrencyPipe, DatePipe], 
  templateUrl: './lista-transacoes.html',
  styleUrl: './lista-transacoes.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaTransacoesComponent implements OnInit {
  private transacoesService = inject(TransacoesService);

  protected transacoes = signal<DadosTransacao[]>([]);
  protected estaCarregando = signal(false);
  protected erroAoCarregar = signal<string | null>(null);

  protected tipoSelecionado = signal<'income' | 'expense' | ''>('');

  protected saldoTotal = computed(() => {
    return this.transacoes().reduce((saldo, t) => {
      return saldo + (t.tipo === 'income' ? t.valor : -t.valor);
    }, 0);
  });

  protected transacoesFiltradas = computed(() => {
    const tipo = this.tipoSelecionado();
    const todasTransacoes = this.transacoes();

    if (!tipo) {
      return todasTransacoes;
    }

    return todasTransacoes.filter(t => t.tipo === tipo);
  });


  ngOnInit(): void {
    this.carregarTransacoes();
  }

  carregarTransacoes(): void {
    this.estaCarregando.set(true);
    this.erroAoCarregar.set(null);

    this.transacoesService.obterTransacoes().pipe(
      finalize(() => this.estaCarregando.set(false))
    ).subscribe({
      next: (data) => {
        this.transacoes.set(data);
      },
      error: (err) => {
        this.erroAoCarregar.set('Falha ao carregar as transações. Tente novamente.');
        console.error(err);
      }
    });
  }

  atualizarFiltro(novoTipo: string): void {
    this.tipoSelecionado.set(novoTipo as 'income' | 'expense' | '');
  }

  adicionarTransacaoNaLista(novaTransacao: DadosTransacao): void {
    this.transacoes.update(txs => [novaTransacao, ...txs]);
  }

  obterClasseCategoria(transacao: DadosTransacao): string {
    const categoriaNormalizada = transacao.categoria
      .toLowerCase()
      .replace(/[^a-z0-9]/g, ''); 
      
    return `linha-transacao categoria-${categoriaNormalizada} ${transacao.tipo}`;
  }
}