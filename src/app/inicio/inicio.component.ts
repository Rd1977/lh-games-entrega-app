import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProdutoService } from '../servicos/produto.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {
  produtos: any[] = [];

  constructor(private produtoService: ProdutoService, private router: Router) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.produtoService.obterProdutos().subscribe({
      next: (dados) => (this.produtos = dados),
      error: (e) => console.error(e)
    });
  }

  editarProduto(id: any): void {
    this.router.navigate(['/cadastro', id]);
  }

  excluirProduto(id: any): void {
    if (!confirm('Deseja realmente excluir este produto?')) return;

    this.produtoService.deletarProduto(Number(id)).subscribe({
      next: () => this.carregarProdutos(),
      error: (e) => console.error(e)
    });
  }
}