# Estudos 12/12: projetos de composição (sem cliente real), estrutura igual às páginas de case da astapable.
# Imagens são esqueletos até os cases reais entrarem: troque sk(...) por <img class="image" ...>.

FERRAMENTAS = ['Figma', 'HTML, CSS e JS', 'WhatsApp']  # confirmar com o Victor

PROJ = [
 dict(slug='padaria', nome='Padaria de bairro', curto='padaria', tags=['Estudo', 'Site', 'WhatsApp'],
  resumo='A encomenda chega por ligação e se perde. O site manda o pedido escrito direto para o WhatsApp',
  h1='Padaria de bairro: um site de uma página em que a encomenda sai escrita, direto no WhatsApp da padaria.',
  escopo=['Página única', 'Cardápio do dia', 'Encomenda pelo WhatsApp', 'Mapa e horário'],
  problema='Hoje a encomenda chega por ligação, no meio do movimento. Alguém anota num papel, e às vezes o papel some.',
  dores=['Pedido anotado à mão, sem conferência', 'No horário de pico, ninguém atende o telefone', 'Quem procura no Google não acha horário nem cardápio'],
  solucao=['Uma página com o cardápio do dia e um botão que monta a mensagem do pedido. A padaria recebe tudo escrito no WhatsApp: nome, itens e horário de retirada.',
           'Nenhum aplicativo novo para instalar. O dono continua no celular que já usa.'],
  grandes=[('Cardápio do dia em primeiro lugar', 'Quem chega pelo celular quer saber o que tem agora. O topo mostra o que está saindo do forno e o botão de encomendar.'),
           ('Do clique à mensagem pronta', 'O cliente escolhe os itens e o horário. O site escreve a mensagem e abre o WhatsApp da padaria.')],
  partes=[('Cardápio', 'Itens com foto e preço, fáceis de trocar pelo próprio dono.'),
          ('Encomenda', 'Um formulário curto que vira mensagem escrita no WhatsApp.'),
          ('Como chegar', 'Endereço, horário e mapa num toque, para quem vem retirar.')],
  depois=[('Encomenda recorrente', 'O pão de toda manhã reservado com um clique.'),
          ('Relatório do mês', 'Quantos pedidos vieram pelo site e em que horários.')]),
 dict(slug='clinica', nome='Clínica odontológica', curto='clínica', tags=['Estudo', 'Agendamento'],
  resumo='Quem procura no Google não acha o horário. O site mostra a semana e marca sem ligar',
  h1='Clínica odontológica: um site que mostra os horários livres da semana e marca a consulta sem ligação.',
  escopo=['Site de 3 páginas', 'Agenda da semana', 'Confirmação no WhatsApp', 'Página de tratamentos'],
  problema='Quem procura dentista no Google quer marcar rápido. Sem horário à vista, a pessoa liga, cai na espera e tenta a próxima clínica.',
  dores=['Agenda só por telefone, em horário comercial', 'Recepção dividida entre o telefone e o balcão', 'Tratamentos sem explicação no site'],
  solucao=['O site mostra a semana com os horários livres. O paciente escolhe, e o pedido chega no WhatsApp da recepção.',
           'A recepção confirma ou ajusta com uma resposta, sem trocar de sistema.'],
  grandes=[('A semana à vista', 'Os horários livres aparecem em blocos grandes, fáceis de tocar no celular.'),
           ('Tratamentos explicados', 'Cada tratamento tem uma página curta: o que é, quanto tempo leva e como se preparar.')],
  partes=[('Agenda', 'Dia e horário escolhidos em dois toques.'),
          ('Confirmação', 'Mensagem pronta no WhatsApp da recepção, com nome e horário.'),
          ('Lembrete', 'Aviso um dia antes, para diminuir as faltas.')],
  depois=[('Retorno', 'Convite para a limpeza a cada seis meses.'),
          ('Relatório do mês', 'Quantas consultas vieram pelo site.')]),
 dict(slug='barbearia', nome='Barbearia', curto='barbearia', tags=['Estudo', 'Site', 'Agenda'],
  resumo='A agenda vive no caderno e no direct. Um link só resolve marcar, remarcar e lembrar',
  h1='Barbearia: um link só, na bio do Instagram, para escolher o barbeiro, marcar, remarcar e receber lembrete.',
  escopo=['Página de agendamento', 'Perfil dos barbeiros', 'Remarcação', 'Link na bio'],
  problema='A agenda vive num caderno e no direct do Instagram. Mensagem se perde, horário duplica e o cliente não sabe quem está livre.',
  dores=['Marcação espalhada entre caderno, direct e WhatsApp', 'Horário duplicado no sábado', 'Cliente falta sem avisar'],
  solucao=['O link da bio leva a uma página com os barbeiros e os horários livres de cada um. Marcar e remarcar fica com o próprio cliente.',
           'A barbearia vê o dia inteiro numa lista, como no caderno.'],
  grandes=[('Escolha pelo barbeiro', 'Cada barbeiro tem foto, estilo e a própria agenda.'),
           ('O dia numa lista só', 'A visão da barbearia é simples como o caderno, só que sem rasura.')],
  partes=[('Barbeiros', 'Foto, especialidade e horários de cada um.'),
          ('Remarcar', 'O cliente troca o horário sem mandar mensagem.'),
          ('Lembrete', 'Aviso no WhatsApp no dia do corte.')],
  depois=[('Plano mensal', 'Cortes do mês já reservados.'),
          ('Relatório do mês', 'Horários mais procurados e faltas.')]),
 dict(slug='hortifruti', nome='Hortifruti', curto='hortifruti', tags=['Estudo', 'Redesenho'],
  resumo='Um site antigo que pesava no celular, refeito para um pedido só: a entrega',
  h1='Hortifruti: um site antigo refeito para o celular em torno de um pedido só, a entrega no bairro.',
  escopo=['Redesenho', 'Cesta montável', 'Pedido no WhatsApp', 'Área de entrega'],
  problema='O site antigo foi feito para computador. No celular, o texto ficava minúsculo e ninguém achava como pedir.',
  dores=['Site que não abre direito no celular', 'Entrega pedida só por ligação', 'Cliente sem saber se o bairro é atendido'],
  solucao=['O site novo tem uma tarefa: montar a cesta e pedir a entrega. Os produtos da semana aparecem primeiro, e o pedido sai escrito no WhatsApp.',
           'Os bairros atendidos e a taxa aparecem antes do pedido, não depois.'],
  grandes=[('Antes e depois no celular', 'O mesmo conteúdo, reorganizado para o polegar.'),
           ('A cesta da semana', 'Produtos da estação em destaque, com preço por quilo.')],
  partes=[('Cesta', 'Itens somados na hora, com o total sempre visível.'),
          ('Área de entrega', 'Bairros atendidos e taxa antes de pedir.'),
          ('Pedido', 'Mensagem pronta no WhatsApp com a cesta inteira.')],
  depois=[('Cesta fixa', 'Entrega toda semana, no mesmo dia.'),
          ('Relatório do mês', 'Pedidos por bairro.')]),
]

def sk(kind='site'):
    """Esqueleto no lugar da imagem: site (janela), fones (dois celulares) ou grade (três telas)."""
    win = ('<div class="sk-win"><div class="sk-bar"><i></i><i></i><i></i><b></b></div>'
           '<span class="sk-l sk-t"></span><span class="sk-l" style="width:72%"></span><span class="sk-l" style="width:48%"></span>'
           '<div class="sk-row"><span></span><span></span><span></span></div></div>')
    fone = ('<div class="sk-fone"><b></b><span class="sk-l sk-t"></span><span class="sk-l" style="width:80%"></span>'
            '<span class="sk-l" style="width:60%"></span><span class="sk-blk"></span><span class="sk-blk"></span></div>')
    inner = {'site': win, 'fones': fone + fone, 'grade': win.replace('sk-win', 'sk-win sm') * 3}[kind]
    return f'<div class="sk sk-{kind}" aria-hidden="true">{inner}</div>'

# visual de cada estudo 12/12: sem aparelho; a marca do ramo em tipo grande + uma peça da interface
VIS = {
    'padaria': dict(bg='#6B3A22', fg='#F6EADF', cor='#F6EADF', ink='#6B3A22', h='Pão quente saindo agora.', cta='Encomendar',
        peca='<p class="pc-k">Encomenda</p><ul class="pc-l"><li><span>Pão de queijo</span><b>12</b></li><li><span>Bolo de fubá</span><b>1</b></li><li><span>Retirar</span><b>sáb, 8h</b></li></ul><i class="pc-b">Enviar no WhatsApp</i>'),
    'clinica': dict(bg='#E3ECEF', fg='#183F42', cor='#2F6F73', ink='#fff', h='Sua consulta em dois toques.', cta='Marcar consulta',
        peca='<p class="pc-k">Quarta, 16</p><div class="pc-s"><span>08:30</span><span class="on">10:00</span><span>11:30</span><span class="off">14:00</span><span>15:30</span><span>17:00</span></div>'),
    'barbearia': dict(bg='#1F2B27', fg='#EDEAE3', cor='#EDEAE3', ink='#1F2B27', h='Corte marcado, sem espera.', cta='Marcar horário',
        peca='<p class="pc-k">Hoje com o Léo</p><div class="pc-s"><span class="off">09:00</span><span>09:40</span><span class="on">10:20</span><span>11:00</span><span>11:40</span><span class="off">12:20</span></div>'),
    'hortifruti': dict(bg='#E4572E', fg='#FFF6EF', cor='#1E4D24', ink='#fff', h='Feira fresca na sua porta.', cta='Pedir entrega',
        peca='<p class="pc-k">Sua cesta</p><ul class="pc-l"><li><span>Tomate</span><b>1 kg</b></li><li><span>Alface</span><b>2 un</b></li><li><span>Banana</span><b>1,5 kg</b></li></ul><i class="pc-b">Entrega hoje no bairro</i>'),
}

def vis(slug):
    v = VIS[slug]
    return (f'<figure class="es-vis" style="--bg:{v["bg"]};--fg:{v["fg"]};--cor:{v["cor"]};--ink:{v["ink"]}" aria-hidden="true">'
            f'<div class="es-mk"><p class="es-hl">{v["h"]}</p><i class="es-btn">{v["cta"]}</i></div>'
            f'<div class="es-peca">{v["peca"]}</div></figure>')

def card(p, i):
    """Cartão do estudo: o trabalho à vista (mini-site + celular), número, nome e resumo."""
    tags = ''.join(f'<span class="tag">{t}</span>' for t in p['tags'])
    return (f'<li class="es-card"><a class="es-a" href="estudo-{p["slug"]}.html" data-sound-click data-cursor-hover data-cursor-text="Ver estudo">'
            f'{vis(p["slug"])}<div class="es-info"><span class="es-n">{i + 1:02d}</span><h3 class="es-nome">{p["nome"]}</h3>'
            f'<span class="es-seta" aria-hidden="true">→</span><p class="es-res">{p["resumo"]}</p><div class="es-tags">{tags}</div></div></a></li>')

def indice():
    return '<ul class="es-grid">\n        ' + '\n        '.join(card(p, i) for i, p in enumerate(PROJ)) + '\n      </ul>'

def lista(xs):
    return '<ul class="bullit-list">' + ''.join(f'<li><p class="p1">{x}</p></li>' for x in xs) + '</ul>'

def caso(p, cta):
    col = lambda t, xs: f'<div class="bullit-column"><p class="tag">{t}</p>{lista(xs)}</div>'
    g1, g2 = p['grandes']
    partes = ''.join(
        f'<section class="case-section"><p class="title-2-case mobile">Parte {i}</p>'
        f'<header class="text-wrapper"><p class="title-2-case gray">/* {t} */</p><p class="p1">{d}</p></header>{sk("fones")}</section>'
        for i, (t, d) in enumerate(p['partes'], 1))
    depois = ''.join(f'<h3 class="title-2-case gray">/* {t} */</h3><header class="text-wrapper"><p class="p1">{d}</p></header>' for t, d in p['depois'])
    return f'''
  <section class="case-section intro">
    <header class="case-section-header"><p class="tag">Estudo de conceito</p><h1 class="title-hero-case">{p["h1"]}</h1></header>
    {sk("site")}
    <div class="case-bullit-wrapper">{col("Papel", ["Design", "Código"])}{col("Escopo", p["escopo"])}{col("Ferramentas", FERRAMENTAS)}{col("Ano", ["2026"])}</div>
  </section>
  <section class="case-section"><div class="case-double-wrapper">
    <div class="case-column cut"><p class="title-2-case gray">/* Problema */</p><header class="text-wrapper"><p class="p1">{p["problema"]}</p>
      <ul class="column-list">{"".join(f'<li><p class="p1">{x}</p></li>' for x in p["dores"])}</ul></header></div>
    <div class="case-column"><p class="title-2-case gray">/* Solução */</p><header class="text-wrapper">{"".join(f'<p class="p1">{x}</p>' for x in p["solucao"])}</header></div>
  </div></section>
  <section class="case-section"><header class="case-section-header"><h2 class="title-1-case">{g1[0]}</h2><p class="p1">{g1[1]}</p></header>{sk("site")}</section>
  <section class="case-section"><header class="case-section-header"><h2 class="title-1-case">{g2[0]}</h2><p class="p1">{g2[1]}</p></header>{sk("grade")}</section>
  {partes}
  <section class="case-section"><header class="case-section-header"><h2 class="title-1-case">Próximos passos</h2></header>{depois}</section>
  <section class="case-section"><div class="case-card"><header class="case-card-header"><p class="title-2-case">Este é um estudo, feito para mostrar o processo.</p>
    <p class="p1">Quer ver o do seu negócio? A prévia é de graça.</p></header>{cta}</div></section>
'''
