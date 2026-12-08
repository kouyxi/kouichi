<script setup lang="ts">
// O que vem no site (molde: o bento do Academy Plus). Mesma grade, mesmas
// superfícies; os textos são só fatos que já estão no FAQ e nos serviços.
import { waLink } from '~/data/contato'

const whatsapp = waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')
// ícones de traço fino, desenhados aqui (24x24)
const ic: Record<string, string> = {
  chave: 'M14 7a4 4 0 1 1-3.9 4.9L4 18v2h2.5v-2h2v-2h2l1.6-1.6A4 4 0 0 1 14 7Zm2 1.5h.01',
  relogio: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  pena: 'm16 3 5 5-11 11H5v-5L16 3Zm-3 3 5 5',
  paginas: 'M8 3h9l3 3v13H8V3Zm0 4H4v14h11v-2',
  zap: 'M4 20l1.3-3.9A8 8 0 1 1 8 19L4 20Zm5-11c0 3.5 2.5 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2L9 9Z',
  ajuste: 'M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4',
  contrato: 'M7 3h7l5 5v13H7V3Zm7 0v5h5M10 13h6M10 17h4',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  conversa: 'M4 5h16v11H9l-5 4V5Z',
  gratis: 'M3 12h18M12 3v18M7 7l10 10',
  pino: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z'
}
</script>

<template>
  <section class="be" aria-labelledby="be-h">
    <div class="be-caixa">
      <p class="c-rot">O que vem no site</p>
      <h2 id="be-h" class="be-tit">Um site bonito<br /><span class="c-prata">que também traz cliente</span></h2>

      <div class="be-grade">
        <div class="be-t be-vital">
          <span class="be-sup" aria-hidden="true" />
          <svg class="be-ic be-ic-grande" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.chave" /></svg>
          <h3 class="be-h3 be-h3-grande">O site<br />é seu</h3>
          <p class="be-leg be-rodape">Domínio no seu nome, arquivos seus</p>
        </div>
        <div class="be-t be-form">
          <span class="be-sup" aria-hidden="true" />
          <svg class="be-ic" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.relogio" /></svg>
          <h3 class="be-h3">No ar em até 15 dias</h3>
          <p class="be-leg">De 5 a 15 dias úteis depois da prévia aprovada</p>
        </div>
        <div class="be-t be-exp">
          <span class="be-sup" aria-hidden="true" />
          <svg class="be-ic" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.pena" /></svg>
          <h3 class="be-h3">Quem desenha<br />é quem programa</h3>
        </div>
        <div class="be-marca"><KStudio class="be-logo" aria-label="Kouichi Studio" /></div>
        <div class="be-t be-rev">
          <span class="be-sup" aria-hidden="true" />
          <p class="be-topo"><svg class="be-ic-p" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.zap" /></svg>Em todas as páginas</p>
          <h3 class="be-h3">WhatsApp<br />à vista</h3>
          <p class="c-pilula">Feito para o celular</p>
        </div>
        <div class="be-t be-fut">
          <span class="be-sup" aria-hidden="true" />
          <h3 class="be-h3">Até 5 páginas<br />no preço</h3>
        </div>
        <div class="be-t be-conv">
          <span class="be-sup" aria-hidden="true" />
          <h3 class="be-h3 be-h3-conv">Veja antes<br />pague depois</h3>
          <a :href="whatsapp" target="_blank" rel="noopener" class="c-botao be-cta" data-track="bento_previa">Ver minha prévia</a>
        </div>
        <div class="be-t be-s be-int">
          <span class="be-sup" aria-hidden="true" />
          <p class="be-linha"><svg class="be-ic-s" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.ajuste" /></svg>Duas rodadas de ajuste</p>
        </div>
        <div class="be-t be-s be-lib">
          <span class="be-sup" aria-hidden="true" />
          <p class="be-linha be-col"><svg class="be-ic-s be-ic-alto" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.contrato" /></svg>Contrato e recibo</p>
        </div>
        <div class="be-t be-s be-car">
          <span class="be-sup" aria-hidden="true" />
          <p class="be-linha"><svg class="be-ic-s" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.link" /></svg>Sem mensalidade</p>
        </div>
        <div class="be-t be-s be-com">
          <span class="be-sup" aria-hidden="true" />
          <p class="be-linha"><svg class="be-ic-s" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.conversa" /></svg>Conversa direto comigo</p>
        </div>
        <div class="be-t be-s be-viv">
          <span class="be-sup" aria-hidden="true" />
          <p class="be-linha"><svg class="be-ic-s" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.pena" /></svg>Prévia grátis</p>
        </div>
        <div class="be-t be-s be-cert">
          <span class="be-sup" aria-hidden="true" />
          <p class="be-linha"><svg class="be-ic-s" viewBox="0 0 24 24" aria-hidden="true"><path :d="ic.pino" /></svg>Feito em Goiânia</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.be { position: relative; overflow: hidden; padding: var(--c-sec) 0; background: var(--c-noite); color: #F1F2EF; }
.be-caixa { width: var(--c-texto); margin-inline: auto; text-align: center; }
.be-tit { margin-top: 1.25rem; font-size: var(--c-tit); font-weight: 400; line-height: 1.1; letter-spacing: -0.04em; text-wrap: balance; }
.be-grade {
  --gap: 1.5rem;
  --lado: calc((100% - var(--gap) * 2) / 3.55);
  --meio: calc((var(--lado) * 1.55 - var(--gap)) / 2);
  display: grid;
  grid-template-columns: minmax(0, var(--lado)) repeat(2, minmax(0, var(--meio))) minmax(0, var(--lado));
  grid-template-rows: 13rem 7.5rem 13rem repeat(3, minmax(5rem, auto));
  grid-template-areas:
    'vital form form exp'
    'vital marca marca rev'
    'fut conv conv rev'
    'int int lib car'
    'com com lib car'
    'com com viv cert';
  gap: var(--gap);
  margin-top: clamp(2.5rem, 3.3vw, 3rem);
  text-align: center;
}
.be-t {
  --mat: radial-gradient(ellipse at -16% 106%, #376D8B, transparent 70%), linear-gradient(113deg, #081624, #18364E 27%, #07101B 52%, #233E59);
  --ref: none;
  --opa: 0.68;
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-width: 0;
  padding: 1.5rem;
  overflow: hidden;
  border-radius: var(--c-raio);
  background: #070C14;
  color: #fff;
}
.be-sup { position: absolute; inset: 0; z-index: -1; background: var(--mat); opacity: var(--opa); pointer-events: none; }
.be-sup::before, .be-sup::after { content: ''; position: absolute; inset: 0; }
.be-sup::before { background: var(--ref); }
.be-sup::after { background: radial-gradient(ellipse at 50% 46%, #03081252, transparent 72%), linear-gradient(180deg, transparent 64%, #03081233); }
.be-vital { grid-area: vital; --ref: linear-gradient(113deg, transparent 13%, #D4E1E7A8 13.2%, #67A1C461 14%, #0A1D307A 29%, #6F9CB83D 29.15%, transparent 29.5%), linear-gradient(157deg, transparent 63%, #B4D7E673 63.2%, #34638261 64%, #08152452 78%, transparent 78.3%), conic-gradient(from 38deg at 78% 21%, transparent 0deg 84deg, #8FB5CF42 84.5deg, #1C3F5959 117deg, transparent 117.5deg); }
.be-form, .be-int, .be-viv {
  --mat: radial-gradient(ellipse 90% 135% at -4% 123%, #3B77AF, transparent 68%), radial-gradient(ellipse 84% 130% at 110% 135%, #8277AC, transparent 74%), linear-gradient(180deg, #111B2B, #1C2F4A 62%, #354463);
  --ref: radial-gradient(ellipse 58% 150% at 100% 112%, #B6A4D8, transparent 72%), radial-gradient(ellipse 55% 110% at -6% 90%, #5EA1D34D, transparent 72%);
}
.be-form { grid-area: form; }
.be-int { grid-area: int; --ref: radial-gradient(ellipse 115% 180% at 108% 112%, transparent 22%, #B6A4D8 30%, #8595C9 41%, transparent 50%, #B6A4D8 55%, transparent 68%), linear-gradient(152deg, transparent 22%, #7192B429 44%, transparent 64%); }
.be-viv { grid-area: viv; --ref: repeating-linear-gradient(174deg, transparent 0, #95B9DD26 1px, #A69BD90F 3px, transparent 9px, transparent 17px), radial-gradient(ellipse 110% 38% at 50% 4%, #B1C9E961, transparent 90%); }
.be-exp, .be-com {
  --mat: radial-gradient(ellipse 140% 190% at 118% -35%, #101C2A 15%, #537286 29%, #1D3446 43%, #0E1D2A 51%, #3F5E74 61%, #132735 77%, #0B151F 94%);
  --ref: radial-gradient(ellipse 140% 190% at 118% -35%, transparent 28%, #C9DCE817 35%, #ABC9DB59 36%, transparent 42%, transparent 57%, #ABC9DB40 58%, transparent 68%), repeating-radial-gradient(ellipse 140% 190% at 118% -35%, #D4E1E70F 0, transparent 1px, transparent 7px);
}
.be-exp { grid-area: exp; }
.be-com { grid-area: com; }
.be-fut, .be-car {
  --mat: radial-gradient(ellipse at 0% 108%, #345E6A, transparent 69%), radial-gradient(ellipse at 104% -24%, #29384F, transparent 73%), linear-gradient(180deg, #0A1926, #102C35);
  --ref: repeating-radial-gradient(ellipse 125% 165% at -14% 115%, transparent 0, #92DADA3B 1px, transparent 2.5px, transparent 13px), repeating-radial-gradient(ellipse 115% 160% at 112% -30%, transparent 0, #A3BEE02B 1px, transparent 3px, transparent 19px), radial-gradient(ellipse at 4% 105%, #5B9FB16B, transparent 72%);
}
.be-fut { grid-area: fut; }
.be-car { grid-area: car; --ref: linear-gradient(66deg, transparent 25%, #66A7BB4A 25.5%, #294D6842 37%, transparent 38% 68%, #A0CCDA4A 68.5%, transparent 79%), linear-gradient(162deg, #6C9DB73B, transparent 46%); }
.be-conv, .be-cert {
  --mat: radial-gradient(ellipse 63% 128% at 50% -48%, #4A586A, transparent 87%), radial-gradient(ellipse at 80% 120%, #27354C73, transparent 76%), linear-gradient(180deg, #111B28, #0A111B);
  --ref: radial-gradient(ellipse 62% 155% at 48% -74%, #CAD8E361, transparent 88%), radial-gradient(ellipse 105% 88% at 50% 131%, #4C5F7B3B, transparent 72%);
}
.be-conv { grid-area: conv; }
.be-cert { grid-area: cert; --ref: conic-gradient(from 42deg at 14% 76%, transparent 0deg 45deg, #B4CEDE52 62deg, #536B8926 92deg, transparent 117deg 222deg, #BEC5DC3D 249deg, transparent 280deg), linear-gradient(138deg, transparent 57%, #BED1E040 57.5%, transparent 63%); }
.be-rev, .be-lib {
  --mat: radial-gradient(ellipse at 120% 18%, #545675, transparent 63%), radial-gradient(ellipse at -5% 110%, #233957, transparent 73%), linear-gradient(90deg, #0B1525, #1B2941 65%, #303850);
  --ref: linear-gradient(90deg, #040A1752, transparent 30%, #060C1A33 57%, #989FC23B 90%, transparent), repeating-linear-gradient(90deg, #ADBED824 0, #6B7EA20D 1px, transparent 4px, #03081433 10px, #03081447 12px, #ADBED824 13px);
}
.be-rev { grid-area: rev; justify-content: space-between; gap: 1rem; }
.be-lib { grid-area: lib; }
.be-s { padding: 0.75rem; --opa: 0.62; }
.be-marca { grid-area: marca; display: grid; place-items: center; padding: 1.5rem; }
.be-logo { width: 100%; max-width: 22rem; height: auto; color: #E8EDF2; }

.be-ic { width: 1.75rem; height: 1.75rem; margin-bottom: 1rem; }
.be-ic-grande { width: 2.75rem; height: 2.75rem; }
.be-ic, .be-ic-p, .be-ic-s { fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; }
.be-h3 { font-size: clamp(1.5rem, 2.3vw, 2rem); font-weight: 400; line-height: 1.1; letter-spacing: -0.04em; text-wrap: balance; }
.be-h3-grande { font-size: clamp(2rem, 3vw, 2.625rem); transform: translateY(-8%); }
.be-conv .be-h3-conv { font-size: clamp(1.25rem, 1.75vw, 1.5625rem); }
.be-leg { margin-top: 0.5rem; font-size: 0.875rem; line-height: 1.625; color: #D4DBE8; }
.be-rodape { position: absolute; left: 1.5rem; right: 1.5rem; bottom: 1.5rem; }
.be-topo { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 11px; letter-spacing: 0.02em; text-transform: uppercase; color: rgb(246 248 252 / 0.86); }
.be-ic-p { width: 0.875rem; height: 0.875rem; }
.be-cta { margin-top: 1.5rem; }
.be-linha { display: flex; justify-content: center; align-items: center; gap: 0.5rem; font-size: clamp(1.0625rem, 1.45vw, 1.25rem); line-height: 1.12; letter-spacing: -0.025em; }
.be-col { flex-direction: column; gap: 0.75rem; font-size: 1.25rem; }
.be-ic-s { flex-shrink: 0; width: 1.125rem; height: 1.125rem; }
.be-ic-alto { width: 1.5rem; height: 1.5rem; }

@media (max-width: 1023px) {
  .be-grade {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(13rem, auto)) auto repeat(4, minmax(5rem, auto)) repeat(2, minmax(13rem, auto));
    grid-template-areas: 'vital form' 'exp fut' 'marca marca' 'int int' 'lib viv' 'lib car' 'com cert' 'rev rev' 'conv conv';
  }
  .be-h3-grande { font-size: clamp(1.5rem, 2.3vw, 2rem); transform: none; }
  .be-rodape { position: static; margin-top: 0.5rem; }
  .be-marca { padding-block: 1.75rem; }
}
@media (max-width: 639px) {
  .be-grade { --gap: 0.625rem; grid-template-rows: repeat(2, minmax(8.5rem, auto)) auto repeat(4, minmax(4rem, auto)) minmax(10rem, auto) minmax(11.5rem, auto); }
  .be-t { padding: 0.75rem; border-radius: 1rem; }
  .be-linha { flex-direction: column; gap: 0.5rem; font-size: 1rem; }
  .be-int .be-linha { flex-direction: row; }
  .be-ic { margin-bottom: 0.625rem; }
  .be-ic-grande { width: 1.75rem; height: 1.75rem; }
  .be-leg { font-size: 0.75rem; line-height: 1.45; text-wrap: balance; }
  .be-h3 { font-size: clamp(1.25rem, 5.2vw, 1.5rem); }
  .be-logo { max-width: 15rem; }
}
</style>
