import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransacoesService } from '../transacoes.service'; 
import { finalize } from 'rxjs';

type DadosTransacao = { _id: string; tipo: 'income' | 'expense'; descricao: string; valor: number; categoria: string; data: Date; };

type FormTransacao = Omit<DadosTransacao, '_id' | 'data' | 'criadoEm' | 'atualizadoEm'>;


@Component({
  selector: 'app-cadastro-transacao',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cadastro-transacao.html',
  styleUrl: './cadastro-transacao.css', 
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CadastroTransacaoComponent {
  private fb = inject(FormBuilder);
  private transacoesService = inject(TransacoesService);
  
  transacaoAdicionada = output<DadosTransacao>();

  protected estaSalvando = signal(false);
  protected erroAoSalvar = signal<string | null>(null);

  formTransacao = this.fb.group<Record<keyof FormTransacao, any>>({
    tipo: this.fb.control(null, Validators.required), 
    descricao: this.fb.control(null, [Validators.required, Validators.minLength(3)]),
    valor: this.fb.control(null, [Validators.required, Validators.min(0.01)]),
    categoria: this.fb.control(null, Validators.required),
  });

  onSubmit(): void {
    if (this.formTransacao.invalid) {
      this.formTransacao.markAllAsTouched();
      return;
    }
    
    const dadosParaAPI = this.formTransacao.value as FormTransacao;

    this.estaSalvando.set(true);
    this.erroAoSalvar.set(null);

    this.transacoesService.cadastrarTransacao(dadosParaAPI).pipe(
        finalize(() => this.estaSalvando.set(false))
    ).subscribe({
        next: (transacaoCriada) => {
            console.log('Transação registrada com sucesso!', transacaoCriada);
            this.formTransacao.reset({ tipo: null });
            this.transacaoAdicionada.emit(transacaoCriada); 
        },
        error: (err) => {
            this.erroAoSalvar.set('Falha ao salvar. Verifique os dados e o servidor.');
            console.error(err);
        }
    });
  }
}