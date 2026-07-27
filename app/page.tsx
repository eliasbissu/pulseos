"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, BarChart3, Bell,
  Boxes, BriefcaseBusiness, Check, ChevronRight, CircleDollarSign, Command,
  Download, FileSpreadsheet, Gauge, Goal, HelpCircle, LayoutDashboard, Menu,
  Moon, Package, Plus, Search, Settings, Sparkles, Sun, Target, TrendingUp,
  Users, WalletCards, X, Zap
} from "lucide-react";

type Theme = "light" | "dark";
type Section = "Resumen" | "Insights" | "Simulador" | "Ventas" | "Clientes" | "Inventario" | "Equipo" | "Objetivos" | "Notificaciones";
type Priority = "Crítica" | "Alta" | "Media" | "Baja";

const months = ["Feb", "Mar", "Abr", "May", "Jun", "Jul"];
const sales = [82, 91, 86, 108, 118, 132];
const nav: {group:string; items:{name:Section; icon:any}[]}[] = [
  { group:"GENERAL", items:[{name:"Resumen",icon:LayoutDashboard},{name:"Insights",icon:Sparkles},{name:"Simulador",icon:Gauge}]},
  { group:"OPERACIÓN", items:[{name:"Ventas",icon:TrendingUp},{name:"Clientes",icon:Users},{name:"Inventario",icon:Boxes},{name:"Equipo",icon:BriefcaseBusiness}]},
  { group:"GESTIÓN", items:[{name:"Objetivos",icon:Target},{name:"Notificaciones",icon:Bell}]},
];

const initialAlerts = [
  {id:1,title:"Inventario crítico",description:"Los audífonos Pro X tienen menos de 5 unidades.",date:"Hace 12 min",priority:"Crítica" as Priority,area:"Inventario",action:"Crear orden de compra",done:false},
  {id:2,title:"Clientes en riesgo",description:"3 clientes clave no compran desde hace 70 días.",date:"Hace 1 h",priority:"Alta" as Priority,area:"Clientes",action:"Programar seguimiento",done:false},
  {id:3,title:"Tareas vencidas",description:"Cinco tareas del equipo superaron su fecha límite.",date:"Hace 3 h",priority:"Media" as Priority,area:"Equipo",action:"Reasignar responsables",done:false},
  {id:4,title:"Meta de ventas cerca",description:"Estás al 92% de la meta mensual de ingresos.",date:"Ayer",priority:"Baja" as Priority,area:"Ventas",action:"Ver oportunidades",done:false},
];

const initialGoals = [
  {id:1,name:"Aumentar ingresos mensuales",description:"Alcanzar $1.5M en ventas recurrentes",deadline:"31 ago 2026",progress:76,owner:"Elias B.",priority:"Alta"},
  {id:2,name:"Reducir inventario inmóvil",description:"Disminuir productos sin rotación a menos del 8%",deadline:"15 sep 2026",progress:58,owner:"Luis R.",priority:"Media"},
  {id:3,name:"Mejorar retención de clientes",description:"Elevar la tasa de retención al 90%",deadline:"30 sep 2026",progress:84,owner:"Ana P.",priority:"Alta"},
];

const insights = [
  {tone:"positive", icon:TrendingUp, title:"Las ventas aceleraron este mes", text:"Los ingresos crecieron 12.4% frente al mes anterior. Software y Servicios explican el 68% del crecimiento.", action:"Ver desglose de ventas"},
  {tone:"warning", icon:Users, title:"Dependencia de un cliente", text:"Grupo Alfa representa el 24% de tus ingresos. Una caída en su consumo afectaría 7 puntos tu salud general.", action:"Revisar concentración"},
  {tone:"info", icon:Package, title:"Capital detenido en inventario", text:"La categoría Accesorios acumula $86,400 en productos con baja rotación durante 45 días.", action:"Optimizar inventario"},
];

export default function PulseOS() {
  const [theme,setTheme] = useState<Theme>("light");
  const [section,setSection] = useState<Section>("Resumen");
  const [sidebar,setSidebar] = useState(false);
  const [palette,setPalette] = useState(false);
  const [onboarding,setOnboarding] = useState(false);
  const [tourStep,setTourStep] = useState(0);
  const [alerts,setAlerts] = useState(initialAlerts);
  const [goals,setGoals] = useState(initialGoals);
  const [query,setQuery] = useState("");
  const [sim,setSim] = useState({ventas:12,precios:3,gastos:-8,empleados:2,clientes:5});
  const [toast,setToast] = useState("");
  const [profileOpen,setProfileOpen] = useState(false);
  const [profile,setProfile] = useState({name:"Elias Bissu",role:"Administrador",company:"Nova Labs"});

  useEffect(()=>{
    const savedTheme=(localStorage.getItem("pulse-theme") as Theme)||"light";
    setTheme(savedTheme);
    const a=localStorage.getItem("pulse-alerts"), g=localStorage.getItem("pulse-goals"), p=localStorage.getItem("pulse-profile");
    if(a) setAlerts(JSON.parse(a));
    if(g) setGoals(JSON.parse(g).map((goal:any)=>({...goal,owner:["Mariana G.","Elias G."].includes(goal.owner)?"Elias B.":goal.owner})));
    if(p) setProfile(JSON.parse(p));
    if(!localStorage.getItem("pulse-onboarded")) setOnboarding(true);
    const key=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setPalette(v=>!v)} if(e.key==="Escape") setPalette(false)};
    addEventListener("keydown",key); return()=>removeEventListener("keydown",key);
  },[]);
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("pulse-theme",theme)},[theme]);
  useEffect(()=>{localStorage.setItem("pulse-alerts",JSON.stringify(alerts))},[alerts]);
  useEffect(()=>{localStorage.setItem("pulse-goals",JSON.stringify(goals))},[goals]);

  const initials=profile.name.trim().split(/\s+/).slice(0,2).map(part=>part[0]?.toUpperCase()).join("")||"U";
  const firstName=profile.name.trim().split(/\s+/)[0]||"Usuario";

  const simData=useMemo(()=>{
    const income=1320000*(1+sim.ventas/100)*(1+sim.precios/100);
    const profit=income*.284-(428000*(1+sim.gastos/100))-sim.empleados*28000;
    const score=Math.max(0,Math.min(100,87+Math.round(sim.ventas*.18+sim.gastos*-.12+sim.clientes*.08-sim.empleados*.3)));
    return {income,profit,score};
  },[sim]);

  const flash=(msg:string)=>{setToast(msg);setTimeout(()=>setToast(""),2400)};
  const go=(s:Section)=>{setSection(s);setSidebar(false);setPalette(false);window.scrollTo({top:0,behavior:"smooth"})};
  const exportCSV=()=>{const rows=[["Métrica","Valor"],["Business Health Score","87"],["Ingresos","1320000"],["Utilidad","375000"],["Clientes activos","248"]];const blob=new Blob(["\ufeff"+rows.map(r=>r.join(",")).join("\n")],{type:"text/csv"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="PulseOS-reporte.csv";a.click();flash("Reporte CSV descargado")};
  const finishTour=()=>{localStorage.setItem("pulse-onboarded","1");setOnboarding(false);flash("Recorrido completado")};

  return <div className="app-shell">
    <aside className={`sidebar ${sidebar?"open":""}`}>
      <div className="brand"><span className="brand-mark"><Activity size={20}/></span><span>Pulse<span>OS</span></span><button className="mobile-close" onClick={()=>setSidebar(false)}><X/></button></div>
      <div className="company"><span className="company-avatar">{profile.company.trim()[0]?.toUpperCase()||"E"}</span><div><strong>{profile.company}</strong><small>Plan Growth</small></div><ChevronRight size={16}/></div>
      <nav>{nav.map(group=><div className="nav-group" key={group.group}><label>{group.group}</label>{group.items.map(item=><button key={item.name} className={section===item.name?"active":""} onClick={()=>go(item.name)}><item.icon size={18}/><span>{item.name}</span>{item.name==="Notificaciones"&&<b>3</b>}</button>)}</div>)}</nav>
      <div className="sidebar-bottom"><button onClick={()=>setOnboarding(true)}><HelpCircle size={18}/> Ayuda y recorrido</button><button onClick={()=>setProfileOpen(true)}><Settings size={18}/> Configuración</button><button className="user user-button" onClick={()=>setProfileOpen(true)} aria-label="Abrir perfil"><span className="avatar">{initials}</span><div><strong>{profile.name}</strong><small>{profile.role}</small></div><span>•••</span></button></div>
    </aside>
    <main>
      <header><button className="menu" onClick={()=>setSidebar(true)}><Menu/></button><button className="search" onClick={()=>setPalette(true)}><Search size={17}/><span>Buscar o ejecutar una acción...</span><kbd>Ctrl K</kbd></button><div className="header-score"><span className="score-dot"/> <span>Salud del negocio</span><strong>87</strong><small>/100</small></div><button className="icon-btn" onClick={()=>setTheme(theme==="light"?"dark":"light")} aria-label="Cambiar tema">{theme==="light"?<Moon size={19}/>:<Sun size={19}/>}</button><button className="icon-btn bell" onClick={()=>go("Notificaciones")}><Bell size={19}/><i>3</i></button><button className="avatar small profile-trigger" onClick={()=>setProfileOpen(true)} aria-label="Abrir perfil">{initials}</button></header>
      <div className="content">
        {section==="Resumen"&&<Dashboard go={go} exportCSV={exportCSV} firstName={firstName}/>} 
        {section==="Insights"&&<Insights/>}
        {section==="Simulador"&&<Simulator sim={sim} setSim={setSim} data={simData}/>} 
        {section==="Notificaciones"&&<Notifications alerts={alerts} setAlerts={setAlerts}/>} 
        {section==="Objetivos"&&<Goals goals={goals} setGoals={setGoals} flash={flash} owner={`${firstName} ${profile.name.trim().split(/\s+/)[1]?.[0]||""}.`.trim()}/>} 
        {["Ventas","Clientes","Inventario","Equipo"].includes(section)&&<Operations section={section}/>} 
      </div>
    </main>

    {palette&&<div className="modal-backdrop" onMouseDown={()=>setPalette(false)}><div className="palette" onMouseDown={e=>e.stopPropagation()}><div className="palette-search"><Search/><input autoFocus placeholder="¿Qué quieres hacer?" value={query} onChange={e=>setQuery(e.target.value)}/><kbd>ESC</kbd></div><div className="palette-list"><label>NAVEGACIÓN</label>{nav.flatMap(g=>g.items).filter(i=>i.name.toLowerCase().includes(query.toLowerCase())).map(i=><button key={i.name} onClick={()=>go(i.name)}><span><i.icon size={18}/> Ir a {i.name}</span><small>Abrir módulo ↵</small></button>)}<label>ACCIONES RÁPIDAS</label><button onClick={()=>{go("Objetivos");flash("Listo para crear un objetivo")}}><span><Plus size={18}/> Crear nuevo objetivo</span><small>Acción</small></button><button onClick={()=>setTheme(theme==="light"?"dark":"light")}><span><Moon size={18}/> Cambiar modo de color</span><small>Apariencia</small></button></div></div></div>}
    {onboarding&&<Onboarding step={tourStep} setStep={setTourStep} finish={finishTour}/>} 
    {profileOpen&&<ProfileModal profile={profile} initials={initials} close={()=>setProfileOpen(false)} save={(next:any)=>{setProfile(next);localStorage.setItem("pulse-profile",JSON.stringify(next));setProfileOpen(false);flash("Perfil actualizado correctamente")}}/>}
    {toast&&<div className="toast"><Check size={17}/>{toast}</div>}
  </div>
}

function Dashboard({go,exportCSV,firstName}:{go:(s:Section)=>void;exportCSV:()=>void;firstName:string}){
  return <><div className="page-title"><div><p>DOMINGO, 26 DE JULIO</p><h1>Buenos días, {firstName} <span>👋</span></h1><p className="subtitle">Tu negocio se ve saludable. Hay 3 áreas que requieren tu atención.</p></div><div className="title-actions"><button className="secondary" onClick={exportCSV}><Download size={17}/> Exportar reporte</button><button className="primary" onClick={()=>go("Simulador")}><Zap size={17}/> Simular escenario</button></div></div>
    <section className="health-card"><div className="health-main"><div className="score-ring"><div><strong>87</strong><small>/ 100</small></div></div><div><span className="eyebrow"><Sparkles size={14}/> BUSINESS HEALTH SCORE</span><h2>Tu negocio está en excelente estado</h2><p>El puntaje subió <b>4 puntos</b> en los últimos 30 días.</p><div className="score-tags"><span className="up"><ArrowUpRight/> Ventas +12%</span><span className="up"><ArrowUpRight/> Margen +2.3%</span><span className="down"><ArrowDownRight/> Inventario −4%</span></div></div></div><div className="health-action"><p>PRÓXIMA MEJOR ACCIÓN</p><strong>Recupera 3 clientes inactivos</strong><span>Impacto estimado: +$82,000/mes</span><button onClick={()=>go("Insights")}>Ver plan recomendado <ArrowUpRight size={16}/></button></div></section>
    <div className="metrics"><Metric icon={CircleDollarSign} label="Ingresos del mes" value="$1,320,400" trend="+12.4%" note="vs. mes anterior"/><Metric icon={WalletCards} label="Utilidad neta" value="$375,200" trend="+8.7%" note="Margen 28.4%"/><Metric icon={Users} label="Clientes activos" value="248" trend="+6.2%" note="15 nuevos este mes"/><Metric icon={Boxes} label="Valor de inventario" value="$684,300" trend="−4.1%" note="Rotación 6.8x" negative/></div>
    <div className="dashboard-grid"><section className="card sales-chart"><CardHead title="Ingresos y utilidad" subtitle="Últimos 6 meses" action="Ver reporte"/><div className="legend"><span><i className="blue"/>Ingresos</span><span><i className="cyan"/>Utilidad</span></div><div className="chart-area"><div className="y-axis"><span>$1.5M</span><span>$1.0M</span><span>$500K</span><span>$0</span></div><div className="bars">{sales.map((v,i)=><div className="bar-group" key={v}><div className="bar income" style={{height:`${v/1.5}%`}}/><div className="bar profit" style={{height:`${v/4.2}%`}}/><span>{months[i]}</span></div>)}</div></div></section><section className="card attention"><CardHead title="Requiere tu atención" subtitle="3 elementos prioritarios" action="Ver todos"/><Alert icon={Users} tone="orange" title="3 clientes en riesgo" text="Sin compras en más de 70 días"/><Alert icon={Package} tone="red" title="2 productos críticos" text="Inventario menor a 5 unidades"/><Alert icon={Goal} tone="yellow" title="5 tareas atrasadas" text="Dos bloquean objetivos clave"/></section></div>
    <div className="dashboard-grid lower"><section className="card"><CardHead title="Insights para tu negocio" subtitle="Generados hoy por PulseOS" action="Ver insights" onAction={()=>go("Insights")}/>{insights.slice(0,2).map((x,i)=><div className={`mini-insight ${x.tone}`} key={i}><x.icon/><div><strong>{x.title}</strong><p>{x.text}</p></div><ChevronRight/></div>)}</section><section className="card"><CardHead title="Actividad reciente" subtitle="Actualizaciones de tu equipo" action="Ver actividad"/><div className="timeline"><Event color="blue" text={<><b>Ana Pérez</b> registró una venta por <b>$42,500</b></>} time="Hace 12 minutos"/><Event color="green" text={<><b>Luis Ramírez</b> completó “Actualizar catálogo”</>} time="Hace 48 minutos"/><Event color="purple" text={<>Inventario de <b>Monitor Ultra 27”</b> actualizado</>} time="Hace 2 horas"/><Event color="orange" text={<>Nuevo cliente: <b>Estudio Norte</b></>} time="Hace 4 horas"/></div></section></div>
  </>
}

function Metric({icon:Icon,label,value,trend,note,negative=false}:any){return <div className="metric card"><div className="metric-top"><span className="metric-icon"><Icon/></span><span className={negative?"trend neutral":"trend"}>{trend} <ArrowUpRight size={13}/></span></div><p>{label}</p><h3>{value}</h3><small>{note}</small></div>}
function CardHead({title,subtitle,action,onAction}:any){return <div className="card-head"><div><h3>{title}</h3><p>{subtitle}</p></div><button onClick={onAction}>{action}<ChevronRight size={15}/></button></div>}
function Alert({icon:Icon,tone,title,text}:any){return <div className="alert-row"><span className={`alert-icon ${tone}`}><Icon/></span><div><strong>{title}</strong><p>{text}</p></div><ChevronRight/></div>}
function Event({color,text,time}:any){return <div className="event"><i className={color}/><div><p>{text}</p><small>{time}</small></div></div>}

function Insights(){return <><SectionTitle eyebrow="INTELIGENCIA EMPRESARIAL" title="Business Insights" subtitle="PulseOS analiza tus datos y transforma patrones en decisiones concretas."/><div className="insight-hero card"><div><span><Sparkles/> ANÁLISIS DE HOY</span><h2>Tu negocio mantiene un impulso positivo</h2><p>Detectamos <b>2 oportunidades</b> y <b>1 riesgo</b> que podrían representar un impacto mensual de hasta <b>$164,000.</b></p></div><div className="hero-number"><strong>+$164K</strong><small>impacto potencial</small></div></div><div className="insight-grid">{insights.map((x,i)=><article className={`insight-card ${x.tone}`} key={i}><span><x.icon/></span><small>{x.tone==="positive"?"OPORTUNIDAD":x.tone==="warning"?"RIESGO":"EFICIENCIA"}</small><h3>{x.title}</h3><p>{x.text}</p><button>{x.action}<ArrowUpRight/></button></article>)}</div><section className="card factor-card"><CardHead title="¿Qué mueve tu Health Score?" subtitle="Contribución de cada factor al puntaje actual"/><div className="factors">{[["Tendencia de ventas",25,23],["Margen de utilidad",20,18],["Estado del inventario",15,11],["Retención de clientes",15,12],["Productividad del equipo",10,9],["Cumplimiento de tareas",10,8],["Alertas críticas",5,6]].map(([n,max,val]:any)=><div className="factor" key={n}><span>{n}</span><div><i style={{width:`${val/max*100}%`}}/></div><b>{val}/{max}</b></div>)}</div></section></>}

function Simulator({sim,setSim,data}:any){const fields=[{key:"ventas",label:"Aumentar ventas",suffix:"%",min:-20,max:40},{key:"precios",label:"Cambiar precios",suffix:"%",min:-15,max:20},{key:"gastos",label:"Cambiar gastos",suffix:"%",min:-30,max:30},{key:"empleados",label:"Contratar empleados",suffix:"",min:0,max:10},{key:"clientes",label:"Nuevos clientes",suffix:"",min:0,max:25}];return <><SectionTitle eyebrow="PLANEACIÓN INTELIGENTE" title="Business Simulator" subtitle="Explora decisiones antes de tomarlas. Tus datos reales nunca serán modificados."/><div className="sim-grid"><section className="card controls"><div className="card-head"><div><h3>Variables del escenario</h3><p>Ajusta los controles para proyectar resultados</p></div><button onClick={()=>setSim({ventas:0,precios:0,gastos:0,empleados:0,clientes:0})}>Restablecer</button></div>{fields.map(f=><div className="control" key={f.key}><div><label>{f.label}</label><strong>{sim[f.key]>0?"+":""}{sim[f.key]}{f.suffix}</strong></div><input type="range" min={f.min} max={f.max} value={sim[f.key]} onChange={e=>setSim({...sim,[f.key]:+e.target.value})}/><div className="range"><span>{f.min}{f.suffix}</span><span>{f.max>0?"+":""}{f.max}{f.suffix}</span></div></div>)}</section><section className="projection"><div className="projection-top"><span><Zap/> ESCENARIO PROYECTADO</span><h3>Así cambiaría tu negocio</h3></div><div className="project-score card"><div className="score-ring small-ring"><div><strong>{data.score}</strong><small>/100</small></div></div><div><p>Business Health Score</p><h2>{data.score>=85?"Excelente":"Saludable"}</h2><span className="up">+{data.score-87} puntos</span></div></div><div className="project-kpis"><div className="card"><p>Ingresos proyectados</p><h3>${Math.round(data.income).toLocaleString("es-MX")}</h3><span className="up"><ArrowUpRight/> {Math.round((data.income/1320000-1)*100)}%</span></div><div className="card"><p>Utilidad proyectada</p><h3>${Math.round(data.profit).toLocaleString("es-MX")}</h3><span className={data.profit>375200?"up":"down"}><ArrowUpRight/> {Math.round((data.profit/375200-1)*100)}%</span></div></div><div className="card recommendation"><Sparkles/><div><strong>Lectura de PulseOS</strong><p>Este escenario mejora el crecimiento, aunque la contratación presiona la utilidad durante el primer mes. El punto de equilibrio llegaría en 11 semanas.</p></div></div></section></div></>}

function Notifications({alerts,setAlerts}:any){return <><SectionTitle eyebrow="CENTRO DE ALERTAS" title="Notificaciones" subtitle="Prioriza lo importante y convierte cada señal en una acción."/><div className="notification-layout"><section className="card"><div className="filter-row"><button className="selected">Todas <b>{alerts.filter((a:any)=>!a.done).length}</b></button><button>Críticas</button><button>Altas</button><button>Resueltas</button></div>{alerts.map((a:any)=><article className={`notification ${a.done?"done":""}`} key={a.id}><span className={`priority-dot ${a.priority.toLowerCase().replace("í","i")}`}/><div><div className="notif-meta"><b>{a.priority}</b><span>{a.area}</span><small>{a.date}</small></div><h3>{a.title}</h3><p>{a.description}</p><button onClick={()=>setAlerts(alerts.map((x:any)=>x.id===a.id?{...x,done:true}:x))}>{a.done?<><Check/> Resuelta</>:<>{a.action}<ArrowUpRight/></>}</button></div></article>)}</section><aside className="card alert-summary"><h3>Resumen</h3><div><span>Críticas</span><b className="red-text">1</b></div><div><span>Altas</span><b className="orange-text">1</b></div><div><span>Medias</span><b>1</b></div><div><span>Bajas</span><b>1</b></div><p><Sparkles/> Resolver las alertas críticas puede elevar tu Health Score hasta <b>3 puntos.</b></p></aside></div></>}

function Goals({goals,setGoals,flash,owner}:any){const add=()=>{setGoals([...goals,{id:Date.now(),name:"Nuevo objetivo estratégico",description:"Define el resultado clave y vincula métricas",deadline:"30 oct 2026",progress:0,owner,priority:"Media"}]);flash("Objetivo creado")};return <><div className="page-title"><SectionTitle eyebrow="OBJETIVOS EMPRESARIALES" title="Objetivos y OKRs" subtitle="Alinea al equipo y mide el avance de forma automática."/><button className="primary" onClick={add}><Plus/> Nuevo objetivo</button></div><div className="goal-overview"><div className="card"><small>OBJETIVOS ACTIVOS</small><strong>{goals.length}</strong><span>2 avanzan según el plan</span></div><div className="card"><small>AVANCE PROMEDIO</small><strong>{Math.round(goals.reduce((s:any,g:any)=>s+g.progress,0)/goals.length)}%</strong><span className="up">+7% este mes</span></div><div className="card"><small>PRÓXIMO VENCIMIENTO</small><strong>36 días</strong><span>Ingresos mensuales</span></div></div><section className="card goal-list">{goals.map((g:any)=><article key={g.id}><div className="goal-status"><Goal/><span>EN CURSO</span></div><div className="goal-body"><div><h3>{g.name}</h3><p>{g.description}</p></div><b className={`pill ${g.priority.toLowerCase()}`}>{g.priority}</b><div className="progress"><div><i style={{width:`${g.progress}%`}}/></div><strong>{g.progress}%</strong></div><div className="goal-foot"><span><span className="avatar tiny">{g.owner.split(" ").map((x:string)=>x[0]).join("")}</span>{g.owner}</span><span>Fecha límite: <b>{g.deadline}</b></span></div></div></article>)}</section></>}

function Operations({section}:any){const data:any={Ventas:{icon:TrendingUp,value:"$1,320,400",label:"Ingresos del mes",items:[["Nova Enterprise","$182,400","Completada"],["Grupo Alfa","$164,800","Completada"],["Estudio Norte","$98,200","Pendiente"],["TechNova MX","$82,500","Completada"]]},Clientes:{icon:Users,value:"248",label:"Clientes activos",items:[["Grupo Alfa","$316,900","Saludable"],["Nova Enterprise","$182,400","Saludable"],["TechNova MX","$156,200","En riesgo"],["Estudio Norte","$98,200","Nuevo"]]},Inventario:{icon:Boxes,value:"$684,300",label:"Valor del inventario",items:[["Monitor Ultra 27”,","48 unidades","Estable"],["Audífonos Pro X","4 unidades","Crítico"],["Hub USB-C 8x1","86 unidades","Estable"],["Teclado Air","12 unidades","Bajo"]]},Equipo:{icon:BriefcaseBusiness,value:"32",label:"Colaboradores",items:[["Ana Pérez","Ventas","94% productividad"],["Luis Ramírez","Operaciones","88% productividad"],["Sofía Torres","Marketing","91% productividad"],["Diego Cruz","Finanzas","86% productividad"]]}};const d=data[section];return <><SectionTitle eyebrow="OPERACIÓN" title={section} subtitle={`Información actualizada y señales clave de ${section.toLowerCase()}.`}/><div className="operations-hero card"><span><d.icon/></span><div><small>{d.label.toUpperCase()}</small><h2>{d.value}</h2><p><b>+12.4%</b> frente al periodo anterior</p></div><button className="primary"><Plus/> Nuevo registro</button></div><section className="card table-card"><div className="card-head"><div><h3>Registros recientes</h3><p>Actualizados automáticamente</p></div><button><Download/> Exportar</button></div>{d.items.map((r:any,i:number)=><div className="data-row" key={i}><span className="record-icon">{r[0][0]}</span><strong>{r[0]}</strong><span>{r[1]}</span><b className="status">{r[2]}</b><button>•••</button></div>)}</section></>}

function SectionTitle({eyebrow,title,subtitle}:any){return <div className="section-title"><p>{eyebrow}</p><h1>{title}</h1><span>{subtitle}</span></div>}

function ProfileModal({profile,initials,close,save}:any){
  const [draft,setDraft]=useState(profile);
  const submit=(e:React.FormEvent)=>{e.preventDefault();if(!draft.name.trim()||!draft.role.trim()||!draft.company.trim())return;save({name:draft.name.trim(),role:draft.role.trim(),company:draft.company.trim()})};
  return <div className="modal-backdrop profile-backdrop" onMouseDown={close}><form className="profile-modal" onSubmit={submit} onMouseDown={e=>e.stopPropagation()}><div className="profile-modal-head"><div><small>CUENTA PERSONAL</small><h2>Editar perfil</h2><p>Personaliza cómo apareces dentro de PulseOS.</p></div><button type="button" onClick={close} aria-label="Cerrar"><X/></button></div><div className="profile-identity"><span className="avatar profile-avatar">{initials}</span><div><strong>{draft.name||"Tu nombre"}</strong><small>{draft.role||"Tu cargo"} · {draft.company||"Tu empresa"}</small></div></div><div className="profile-fields"><label>Nombre completo<input autoFocus value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})} placeholder="Ej. Elias Bissu" maxLength={60}/></label><label>Cargo<input value={draft.role} onChange={e=>setDraft({...draft,role:e.target.value})} placeholder="Ej. Administrador" maxLength={50}/></label><label>Empresa<input value={draft.company} onChange={e=>setDraft({...draft,company:e.target.value})} placeholder="Ej. Nova Labs" maxLength={60}/></label></div><p className="profile-note">Los cambios se guardan en este navegador y se reflejan inmediatamente en la aplicación.</p><div className="profile-actions"><button type="button" className="secondary" onClick={close}>Cancelar</button><button type="submit" className="primary"><Check/> Guardar cambios</button></div></form></div>
}

function Onboarding({step,setStep,finish}:any){const steps=[{icon:Activity,title:"Bienvenida a PulseOS",text:"Tu nuevo centro de inteligencia empresarial. En menos de un minuto conocerás cómo convertir datos en mejores decisiones."},{icon:Gauge,title:"La salud de tu negocio, clara",text:"El Business Health Score combina ventas, margen, inventario, clientes y equipo. Siempre sabrás qué lo mueve y cómo mejorarlo."},{icon:Sparkles,title:"Insights que te dicen qué hacer",text:"PulseOS detecta riesgos y oportunidades, los explica en lenguaje claro y recomienda la siguiente mejor acción."},{icon:Command,title:"Todo a un atajo de distancia",text:"Presiona Ctrl + K en cualquier momento para navegar, buscar información o ejecutar acciones rápidas."}];const s=steps[step];return <div className="modal-backdrop onboarding"><div className="tour"><button className="tour-close" onClick={finish}><X/></button><div className="tour-visual"><span className="tour-logo"><Activity/></span><div className="pulse-lines"><i/><i/><i/></div><s.icon className="tour-icon"/></div><div className="tour-content"><small>PASO {step+1} DE {steps.length}</small><h2>{s.title}</h2><p>{s.text}</p><div className="tour-footer"><div>{steps.map((_:any,i:number)=><i className={i===step?"active":""} key={i}/>)}</div>{step===steps.length-1?<button className="primary" onClick={finish}>Entrar a PulseOS <ArrowUpRight/></button>:<button className="primary" onClick={()=>setStep(step+1)}>Continuar <ChevronRight/></button>}</div></div></div></div>}
