import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CadastroTransacaoComponent } from './cadastro-transacao/cadastro-transacao';
import { ListaTransacoesComponent } from './lista-transacoes/lista-transacoes';

type DadosTransacao = { 
  _id: string; 
  tipo: 'income' | 'expense'; 
  descricao: string; 
  valor: number; 
  categoria: string; 
  data: Date; 
};

@Component({
  selector: 'app-root',
  imports: [CommonModule, CadastroTransacaoComponent, ListaTransacoesComponent], 
  template: `
    <header>
      <h1>Gerenciador Financeiro Pessoal</h1>
    </header>
    <main class="container">
      <app-cadastro-transacao 
        (transacaoAdicionada)="aoAdicionarTransacao($event)" 
      />
      <app-lista-transacoes #listaTransacoesComponent />
    </main>
  `,
  styles: [`
    header {
      background-color: #007bff;
      color: white;
      padding: 20px;
      text-align: center;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    h1 {
      margin: 0;
      font-size: 1.8em;
    }
    .container {
      max-width: 1000px;
      margin: 30px auto;
      padding: 0 20px;
      display: grid;
      gap: 30px;
    }
    @media (min-width: 768px) {
      .container {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class AppComponent {
  
  @ViewChild('listaTransacoesComponent') 
  listaTransacoesComponent!: ListaTransacoesComponent;

  /**
   * Método chamado quando o formulário emite uma transação recém-criada.
   * Ele atualiza a lista sem precisar recarregar todos os dados da API.
    @param novaTransacao 
   */
  aoAdicionarTransacao(novaTransacao: DadosTransacao): void {
    if (this.listaTransacoesComponent) {
      // Chama o método público do componente filho
      this.listaTransacoesComponent.adicionarTransacaoNaLista(novaTransacao);
      console.log('AppComponent: Transação adicionada localmente à lista com sucesso.');
    }
  }
}