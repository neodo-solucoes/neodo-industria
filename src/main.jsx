import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const ASSETS='https://neodo.com.br/assets/';
const BRAND={
  logo:ASSETS+'logo-B4KfqWc_.svg',
  logoLight:ASSETS+'logo-negativo-C6TD3NBj.svg',
  phone:'5585987053309',
  email:'atendimentoneodo@gmail.com',
  hero:ASSETS+'capa-industria-D2WU3ubV.jpg',
  feature:ASSETS+'ind-linha-B23NGZl6.jpg',
};
const services=[
 {number:'01',icon:'arm',title:'Automação industrial',text:'Projetos de controle e automação para modernizar processos, máquinas e linhas de produção.',items:['Programação de CLPs e IHMs','Sistemas supervisórios e SCADA','Projeto e montagem de painéis de automação','Integração de sensores, máquinas e equipamentos','Controle e otimização de processos','Rastreabilidade e monitoramento da produção']},
 {number:'02',icon:'gear',title:'Retrofit de equipamentos',text:'Modernização de máquinas e sistemas para ampliar desempenho, segurança e vida útil.',items:['Levantamento técnico de máquinas e instalações','Atualização de comandos e sistemas de controle','Substituição e integração de componentes','Adequação de sistemas de acionamento','Modernização de painéis elétricos','Testes funcionais e comissionamento']},
 {number:'03',icon:'radio',title:'IoT e monitoramento',text:'Conectividade de equipamentos, coleta de dados e acompanhamento contínuo da operação.',items:['Conectividade industrial e IIoT','Aquisição e gerenciamento de dados','Monitoramento remoto de equipamentos','Sensores e medição de grandezas','Alarmes e notificações operacionais','Integração com plataformas de dados']},
 {number:'04',icon:'shield',title:'Segurança e adequação às NRs',text:'Avaliação técnica, documentação e adequação de instalações, máquinas e atividades.',items:['Laudos técnicos de instalações e equipamentos','Adequação à NR-10: prontuário, diagramas e sinalização','Avaliação e adequação de máquinas à NR-12','Avaliação de atividades em altura à NR-35','Auditorias internas de segurança do trabalho','Treinamentos e capacitação profissional']},
 {number:'05',icon:'chart',title:'Dashboards e dados',text:'Transforme dados operacionais em indicadores para acompanhar desempenho e orientar decisões.',items:['Coleta e tratamento de dados operacionais','Dashboards de produção e eficiência','Indicadores de OEE e disponibilidade','Visualização de dados em tempo real','Integração de fontes de dados','Apoio à análise de desempenho da planta']},
 {number:'06',icon:'layers',title:'Integração de sistemas',text:'Conecte máquinas, sistemas de controle e plataformas de gestão em um fluxo de informações unificado.',items:['Integração entre CLPs, IHMs e SCADA','Conexão com sistemas MES e ERP','Comunicação entre máquinas e equipamentos','Integração de dados de diferentes fontes','Desenvolvimento de interfaces e aplicações','Organização do fluxo de informações da operação']},
];
const applications=[
 {title:'Linha de produção inteligente',text:'Automação integrada, controle de processo e ajustes em tempo real para melhorar produtividade e qualidade.',image:ASSETS+'ind-linha-B23NGZl6.jpg'},
 {title:'Monitoramento de ativos',text:'Acompanhamento da condição de máquinas, com dados de desempenho, alarmes e histórico operacional.',image:ASSETS+'ind-ativos-DPnxJqSv.jpg'},
 {title:'Análise operacional em tempo real',text:'Indicadores de produção, eficiência e desempenho para uma visão mais completa da planta.',image:ASSETS+'ind-analise-BjU30y--.jpg'},
];
const benefits=[
 {icon:'chart',title:'Eficiência',text:'Mais produtividade, menos paradas e melhor aproveitamento dos recursos.'},
 {icon:'shield',title:'Segurança',text:'Operações mais seguras, confiáveis e alinhadas às normas aplicáveis.'},
 {icon:'box',title:'Rastreabilidade',text:'Registro e histórico de dados para acompanhar o processo produtivo.'},
 {icon:'brain',title:'Inteligência operacional',text:'Dados organizados para apoiar decisões técnicas e gerenciais.'},
];
const faqs=[
 ['A NEODO trabalha com máquinas que já estão em operação?','Sim. O diagnóstico considera os equipamentos existentes, o sistema de controle, a infraestrutura e os objetivos de modernização. A viabilidade e o escopo são definidos após a avaliação técnica.'],
 ['É possível integrar máquinas antigas a sistemas novos?','Em muitos casos, sim. A possibilidade depende dos controladores, interfaces de comunicação, sensores e condições dos equipamentos. Essa compatibilidade é avaliada no levantamento técnico.'],
 ['A NEODO realiza adequação às NR-10 e NR-12?','A NEODO atua com avaliação técnica, documentação e soluções de adequação relacionadas às normas, conforme o escopo e as condições identificadas em cada instalação ou máquina.'],
 ['É possível acompanhar a produção por dashboards?','Sim. Os indicadores e painéis são definidos conforme os dados disponíveis, os equipamentos e as necessidades de acompanhamento da operação.'],
];
function Icon({name,size=27}){
 const p={
  arm:<><path d="M3 21h10M8 21v-3M8 18l3-7M11 11l6-4M17 7l3 3M17 7l1-3"/><circle cx="8" cy="18" r="1.6"/><circle cx="11" cy="11" r="1.6"/><circle cx="17" cy="7" r="1.6"/></>,
  gear:<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 1.7-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L8 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H6.7v-2.4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L8 8.6l1.7-1.7.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.7 1.7-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z"/></>,
  radio:<><circle cx="12" cy="12" r="1.6"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/></>,
  shield:<><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  chart:<><path d="M3 21h18M6 21v-6M11 21V8M16 21v-9M21 21V4"/></>,
  layers:<><path d="m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5"/></>,
  brain:<><path d="M12 4.5a3 3 0 0 0-5.6-1.4A3 3 0 0 0 4 6.5a3 3 0 0 0-1 5.2 3.5 3.5 0 0 0 2 5.8A3 3 0 0 0 12 19.5ZM12 4.5a3 3 0 0 1 5.6-1.4A3 3 0 0 1 20 6.5a3 3 0 0 1 1 5.2 3.5 3.5 0 0 1-2 5.8 3 3 0 0 1-7 2M12 4.5v15"/></>,
  box:<><path d="m21 8-9-5-9 5v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8"/></>,
  check:<path d="m5 12 4 4L19 6"/>,
  arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,
  menu:<><path d="M4 7h16M4 12h16M4 17h16"/></>,
  close:<path d="m6 6 12 12M18 6 6 18"/>,
 };
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p[name]||p.check}</svg>;
}
function WhatsApp({children,className='button button--primary',message='Olá! Gostaria de conversar sobre uma solução industrial com a NEODO.'}){
 return <a className={className} href={'https://wa.me/'+BRAND.phone+'?text='+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">{children}</a>;
}
function Header(){
 const [open,setOpen]=useState(false);
 const links=[['Soluções','#solucoes'],['Aplicações','#aplicacoes'],['Resultados','#resultados'],['Processo','#processo'],['Contato','#contato']];
 return <header className="header"><div className="container header__inner">
  <a href="#inicio" className="brand"><img src={BRAND.logo} alt="NEODO Soluções Inteligentes"/></a>
  <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Fechar menu':'Abrir menu'}><Icon name={open?'close':'menu'}/></button>
  <nav className={open?'nav nav--open':'nav'} aria-label="Navegação principal">{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
  <WhatsApp className="button button--header">Solicitar proposta <Icon name="arrow" size={16}/></WhatsApp>
 </div></header>;
}
function ServiceCard({service}){
 const [open,setOpen]=useState(false);
 return <>
  <button className="service-card" onClick={()=>setOpen(true)} aria-haspopup="dialog">
   <span className="service-card__top"><span className="service-card__number">{service.number}</span><span className="service-card__icon"><Icon name={service.icon}/></span></span>
   <span className="service-card__title">{service.title}</span><span className="service-card__text">{service.text}</span>
   <span className="service-card__link">Conhecer serviços <Icon name="arrow" size={16}/></span>
  </button>
  {open&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false);}}>
   <section className="modal" role="dialog" aria-modal="true" aria-labelledby={'modal-'+service.number}>
    <button className="modal__close" onClick={()=>setOpen(false)} aria-label="Fechar"><Icon name="close"/></button>
    <span className="eyebrow">NEODO INDÚSTRIA · SERVIÇOS</span><h3 id={'modal-'+service.number}>{service.title}</h3><p>{service.text}</p>
    <ul className="check-list">{service.items.map(item=><li key={item}><Icon name="check" size={18}/>{item}</li>)}</ul>
    <WhatsApp message={'Olá! Tenho interesse em '+service.title.toLowerCase()+'. Gostaria de solicitar uma avaliação para minha indústria.'}>Conversar sobre esta solução <Icon name="arrow" size={16}/></WhatsApp>
   </section>
  </div>}
 </>;
}
function ContactForm(){
 const [sent,setSent]=useState(false);
 function submit(e){
  e.preventDefault();const d=new FormData(e.currentTarget);
  const message=['Olá! Vim pelo portal NEODO Indústria.','Nome: '+d.get('name'),'Empresa: '+d.get('company'),'E-mail: '+d.get('email'),'Telefone: '+d.get('phone'),'Interesse: '+d.get('interest'),'Demanda: '+d.get('message')].join('\n');
  window.open('https://wa.me/'+BRAND.phone+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');setSent(true);
 }
 return <form className="contact-form" onSubmit={submit}>
  <div className="form-grid">
   <label>Seu nome<input name="name" autoComplete="name" required placeholder="Nome completo"/></label>
   <label>Empresa<input name="company" autoComplete="organization" required placeholder="Nome da empresa"/></label>
   <label>E-mail<input name="email" type="email" autoComplete="email" required placeholder="voce@empresa.com.br"/></label>
   <label>Telefone<input name="phone" type="tel" autoComplete="tel" required placeholder="(00) 00000-0000"/></label>
  </div>
  <label>Área de interesse<select name="interest" defaultValue="" required><option value="" disabled>Selecione uma opção</option>{services.map(s=><option key={s.number}>{s.title}</option>)}</select></label>
  <label>Descreva sua necessidade<textarea name="message" rows="4" required placeholder="Conte sobre o processo, equipamento ou desafio que deseja resolver."/></label>
  <button className="button button--primary" type="submit">Enviar solicitação pelo WhatsApp <Icon name="arrow" size={16}/></button>
  {sent&&<p className="form-success" role="status">Sua mensagem foi preparada no WhatsApp. Conclua o envio na nova janela.</p>}
  <small>Seus dados serão utilizados somente para responder à sua solicitação.</small>
 </form>;
}
function App(){
 return <div id="inicio"><Header/><main>
  <section className="hero"><div className="hero__image" style={{backgroundImage:'linear-gradient(90deg,rgba(6,23,48,.92) 0%,rgba(6,23,48,.78) 46%,rgba(6,23,48,.15) 100%),url('+BRAND.hero+')'}}/>
   <div className="container hero__content"><span className="eyebrow eyebrow--light">NEODO · ENGENHARIA E AUTOMAÇÃO INDUSTRIAL</span>
    <h1>Automação e tecnologia para a sua <em>indústria.</em></h1>
    <p>Mais produtividade, mais controle e decisões orientadas por dados. Engenharia aplicada para modernizar processos, conectar equipamentos e elevar a performance industrial.</p>
    <div className="hero__actions"><WhatsApp>Solicitar proposta <Icon name="arrow" size={17}/></WhatsApp><a className="button button--ghost" href="#solucoes">Ver soluções industriais</a></div>
    <div className="hero__proof"><span><Icon name="check" size={17}/> Engenharia aplicada</span><span><Icon name="check" size={17}/> Integração de sistemas</span><span><Icon name="check" size={17}/> Dados para decisões</span></div>
   </div>
  </section>
  <section className="intro section"><div className="container intro__grid"><div><span className="eyebrow">TECNOLOGIA APLICADA À PRODUÇÃO</span><h2>Mais controle sobre a operação. <em>Mais inteligência para decidir.</em></h2></div><p>A NEODO combina engenharia elétrica, eletrônica, automação e programação para desenvolver soluções adequadas à realidade de cada planta. O ponto de partida é compreender o processo, os equipamentos e os resultados esperados.</p></div></section>
  <section className="section section--soft" id="solucoes"><div className="container"><div className="section-heading"><span className="eyebrow">O QUE FAZEMOS</span><h2>Soluções para a indústria</h2><p>Da automação de máquinas à integração de dados, com foco em eficiência, segurança e confiabilidade.</p></div><div className="service-grid">{services.map(s=><ServiceCard key={s.number} service={s}/>)}</div></div></section>
  <section className="section" id="aplicacoes"><div className="container"><div className="section-heading section-heading--left"><span className="eyebrow">APLICAÇÕES</span><h2>Engenharia aplicada à operação</h2><p>Soluções que geram resultado em diferentes contextos da indústria.</p></div><div className="application-grid">{applications.map((a,i)=><article className="application-card" key={a.title}><div className="application-card__image" style={{backgroundImage:'url('+a.image+')'}}/><div className="application-card__body"><span className="application-card__number">0{i+1}</span><h3>{a.title}</h3><p>{a.text}</p></div></article>)}</div></div></section>
  <section className="feature-band"><div className="container feature-band__grid"><div><span className="eyebrow eyebrow--light">RESULTADOS PARA A SUA PLANTA</span><h2>Transforme dados e equipamentos em <em>vantagem operacional.</em></h2><p>Conectividade, controle e indicadores ajudam a compreender o desempenho da operação, identificar oportunidades e apoiar decisões com mais informação.</p><WhatsApp>Conversar com a NEODO <Icon name="arrow" size={16}/></WhatsApp></div><img src={BRAND.feature} alt="Linha de produção industrial com câmera de inspeção"/></div></section>
  <section className="section section--soft" id="resultados"><div className="container"><div className="section-heading"><span className="eyebrow">COMO GERAMOS VALOR</span><h2>Mais do que automatizar</h2><p>Tecnologia, dados e engenharia aplicados para tornar a indústria mais produtiva, segura e competitiva.</p></div><div className="benefit-grid">{benefits.map((b,i)=><article className="benefit-card" key={b.title}><span className="benefit-card__icon"><Icon name={b.icon} size={28}/></span><span className="application-card__number">0{i+1}</span><h3>{b.title}</h3><p>{b.text}</p></article>)}</div></div></section>
  <section className="section" id="processo"><div className="container"><div className="section-heading"><span className="eyebrow">NOSSO PROCESSO</span><h2>Da análise à operação</h2><p>Etapas para desenvolver uma solução compatível com a realidade da sua planta.</p></div><div className="steps-grid">{[['01','Diagnóstico','Entendemos o processo, os equipamentos, a infraestrutura e os pontos de melhoria.'],['02','Engenharia e planejamento','Definimos requisitos, arquitetura, escopo e soluções técnicas.'],['03','Desenvolvimento e implantação','Desenvolvemos, integramos e testamos a solução conforme o projeto.'],['04','Validação e acompanhamento','Verificamos o funcionamento e orientamos a equipe para a utilização.']].map(([n,t,d])=><article className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
  <section className="section faq-section"><div className="container faq-grid"><div><span className="eyebrow">DÚVIDAS FREQUENTES</span><h2>Antes de iniciar um projeto</h2><p>Algumas respostas sobre automação, modernização e integração industrial.</p></div><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>
  <section className="contact-section" id="contato"><div className="container contact-grid"><div className="contact-copy"><span className="eyebrow eyebrow--light">FALE COM A NEODO</span><h2>Vamos identificar oportunidades para <em>a sua indústria?</em></h2><p>Conte um pouco sobre sua operação, equipamentos ou desafios. A conversa inicial ajuda a definir o melhor caminho técnico.</p><div className="contact-direct"><a href={'mailto:'+BRAND.email}>{BRAND.email}</a><WhatsApp className="text-link">Ou fale diretamente pelo WhatsApp <Icon name="arrow" size={16}/></WhatsApp></div></div><ContactForm/></div></section>
 </main><footer className="footer"><div className="container footer__inner"><img src={BRAND.logoLight} alt="NEODO Soluções Inteligentes"/><p>NEODO Indústria · Engenharia, automação e tecnologia industrial.</p><span>© {new Date().getFullYear()} NEODO. Todos os direitos reservados.</span></div></footer></div>;
}
createRoot(document.getElementById('root')).render(<App/>);
