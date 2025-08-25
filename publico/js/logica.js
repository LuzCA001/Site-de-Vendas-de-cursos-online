document.addEventListener('DOMContentLoaded', () => {
  
    const campoQuantidade = document.getElementById('quantidade');
    const secaoCompra = document.querySelector('.secao-compra'); 
    const elementoValorTotal = document.getElementById('valor-total');

   
    if (campoQuantidade && secaoCompra && elementoValorTotal) {
        
       
        const precoUnitario = parseFloat(secaoCompra.querySelector('.preco-detalhe').dataset.preco);

        function calcularTotal() {
            const quantidade = parseInt(campoQuantidade.value);
            
            
            if (isNaN(quantidade) || quantidade < 1) {

                elementoValorTotal.textContent = precoUnitario.toFixed(2).replace('.', ',');
                return;
            }

            const total = quantidade * precoUnitario;
            
        
            elementoValorTotal.textContent = total.toFixed(2).replace('.', ',');
        }

        campoQuantidade.addEventListener('input', calcularTotal);
    }
});