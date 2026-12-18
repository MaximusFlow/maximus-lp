# Gera cartoes.html (usado na página e na textura da cena) e cena/cartoes-tex.html
import pathlib
D = pathlib.Path(__file__).resolve().parent
ck = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
ic = {
    'lupa': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    'wa': '<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/>',
    'cx': '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
    'din': '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
    'ia': '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    'doc': '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7"/>',
    'pago': '<path d="M3 8h18v10H3z"/><circle cx="12" cy="13" r="2.6"/><path d="M6 11v4M18 11v4"/>',
}
I = lambda n: f'<svg viewBox="0 0 24 24">{ic[n]}</svg>'
ln = lambda t, c='': f'<div class="ln ok {c}"><b>{ck}</b><div>{t}</div></div>'
card = lambda cls, i, tit, corpo: f'<div class="cx {cls}" data-n="3"><header>{I(i)}{tit}</header><div class="m">{corpo}</div></div>\n'
H = card('', 'lupa', 'Diagnóstico', '<h4>O que mais trava a empresa</h4><div class="ln um i1"><b>1</b><div>Orçamento sem retorno<small>Começamos por aqui</small></div></div><div class="ln i2"><b>2</b><div>Pedido digitado três vezes</div></div><div class="ln i3"><b>3</b><div>Cobrança feita à mão</div></div>')
H += card('wa', 'wa', 'Atendimento no WhatsApp', '<p class="bl">Oi, fazem orçamento para revenda?</p><p class="bl o i1">Fazemos, sim! Para qual cidade?<small>Resposta automática</small></p><p class="dia i2">3 dias depois</p><p class="bl o i3">Oi, Ana! Conseguiu ver a proposta?<small>Follow-up automático</small></p>')
H += card('', 'cx', 'Operação', '<h4>Pedido 482</h4>' + ln('Recebido por e-mail') + ln('Lançado no sistema', 'i1') + ln('Estoque conferido', 'i2') + '<p class="pe i3">Ninguém precisou digitar</p>')
H += card('', 'din', 'Financeiro', '<div class="vl"><strong>R$ 4.800</strong><span>Fatura 1093</span></div>' + ln('Cobrança enviada') + ln('Lembrete enviado', 'i1') + ln('Pagamento recebido', 'i2') + '<p class="pe i3">Baixa feita sozinha</p>')
H += card('ia', 'ia', 'Assistente de IA', '<p class="bl o">Quanto temos a receber?</p><p class="bl i1"><strong>R$ 41 mil</strong>em 6 faturas, 2 atrasadas</p><p class="bt i2">Cobrar as atrasadas</p><p class="bl i3">Pronto, cobranças enviadas.</p>')
ic['proc'] = '<rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><path d="M10 7h5a3 3 0 0 1 3 3v4M14 17H9a3 3 0 0 1-3-3v-4"/>'
ic['casa'] = '<path d="M5 21V5l9-2v18M14 9h5v12M3 21h18M8.5 8.5h2M8.5 12.5h2M8.5 16.5h2"/>'
ic['venda'] = '<path d="M4 18l6-6 4 4 7-8M15 8h6v6"/>'
ic['plug'] = '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'
for i, t in (('casa', 'Sua<br>Empresa'), ('wa', 'Atendimento'), ('ia', 'IA'), ('venda', 'Vendas'), ('proc', 'Processos'), ('din', 'Financeiro'), ('plug', 'Integrações')):
    H += f'<div class="no{" meio" if i == "casa" else ""}">{I(i)}<span>{t}</span></div>\n'
(D / 'cartoes.html').write_text(H)
(D / 'cena' / 'cartoes-tex.html').write_text('<!doctype html><meta charset=utf-8><style>@font-face{font-family:Geist;src:url(tex/geist-latin.woff2);font-weight:100 900}body{background:transparent;margin:30px}' + (D / 'cartoes.css').read_text() + '.cx,.no{margin:30px}.cx *{transition:none!important}</style>' + H)
