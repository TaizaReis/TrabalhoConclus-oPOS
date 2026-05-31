const assert = require('assert');
const ServicoDePagamento = require('../src/ServicoDePagamento');

describe('Testes do ServicoDePagamento', function() {
    it('deve registrar um pagamento com categoria "cara" se o valor > 100', function() {
        const servico = new ServicoDePagamento();
        servico.pagar('123', 'Empresa Teste', 150.00);
        const ultimo = servico.consultarUltimoPagamento();
        assert.strictEqual(ultimo.categoria, 'cara');
    });

    it('deve registrar um pagamento com categoria "padrão" se o valor <= 100', function() {
        const servico = new ServicoDePagamento();
        servico.pagar('456', 'Empresa Teste', 50.00);
        const ultimo = servico.consultarUltimoPagamento();
        assert.strictEqual(ultimo.categoria, 'padrão');
    });
});