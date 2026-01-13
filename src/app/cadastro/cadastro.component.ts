import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoService } from '../servicos/produto.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent {
  titulo = 'Cadastrar Produto';

  produto: any = {
    produto: '',
    descricao: '',
    foto: '',
    preco: 0
  };

  private id?: number;

  constructor(
    private service: ProdutoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    const paramId = this.route.snapshot.paramMap.get('id');
    if (paramId) {
      this.id = Number(paramId);
      this.titulo = 'Editar Produto';

      this.service.obterProdutoPorId(this.id).subscribe((p) => {
        this.produto = p;
      });
    }
  }

  salvar() {
    if (this.id) {
      this.service.atualizarProduto(this.id, this.produto).subscribe(() => {
        this.router.navigate(['/inicio']);
      });
    } else {
      this.service.adicionarProduto(this.produto).subscribe(() => {
        this.router.navigate(['/inicio']);
      });
    }
  }

  cancelar() {
    this.router.navigate(['/inicio']);
  }
}
