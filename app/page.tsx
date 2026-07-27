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
type BusinessRecord = {id:number;name:string;value:string;status:string;amount:number;meta?:string};

const initialRecords:Record<string,BusinessRecord[]> = {
  Ventas:[{id:1,name:"Nova Enterprise",value:"$182,400",status:"Completada",amount:182400},{id:2,name:"Grupo Alfa",value:"$164,800",status:"Completada",amount:164800},{id:3,name:"Estudio Norte",value:"$98,200",status:"Pendiente",amount:98200},{id:4,name:"TechNova MX",value:"$82,500",status:"Completada",amount:82500}],
  Clientes:[{id:1,name:"Grupo Alfa",value:"$316,900",status:"Saludable",amount:316900},{id:2,name:"Nova Enterprise",value:"$182,400",status:"Saludable",amount:182400},{id:3,name:"TechNova MX",value:"$156,200",status:"En riesgo",amount:156200},{id:4,name:"Estudio Norte",value:"$98,200",status:"Nuevo",amount:98200}],
  Inventario:[{id:1,name:"Monitor Ultra 27”",value:"48 unidades",status:"Estable",amount:48},{id:2,name:"Audífonos Pro X",value:"4 unidades",status:"Crítico",amount:4},{id:3,name:"Hub USB-C 8x1",value:"86 unidades",status:"Estable",amount:86},{id:4,name:"Teclado Air",value:"12 unidades",status:"Bajo",amount:12}],
  Equipo:[{id:1,name:"Ana Pérez",value:"Ventas",status:"94% productividad",amount:94},{id:2,name:"Luis Ramírez",value:"Operaciones",status:"88% productividad",amount:88},{id:3,name:"Sofía Torres",value:"Marketing",status:"91% productividad",amount:91},{id:4,name:"Diego Cruz",value:"Finanzas",status:"86% productividad",amount:86}]
};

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
  const [records,setRecords] = useState(initialRecords);

  useEffect(()=>{
    const savedTheme=(localStorage.getItem("pulse-theme") as Theme)||"light";
    setTheme(savedTheme);
    const a=localStorage.getItem("pulse-alerts"), g=localStorage.getItem("pulse-goals"), p=localStorage.getItem("pulse-profile"), r=localStorage.getItem("pulse-records");
    if(a) setAlerts(JSON.parse(a));
    if(g) setGoals(JSON.parse(g).map((goal:any)=>({...goal,owner:["Mariana G.","Elias G."].includes(goal.owner)?"Elias B.":goal.owner})));
    if(p) setProfile(JSON.parse(p));
    if(r) setRecords(JSON.parse(r));
    if(!localStorage.getItem("pulse-onboarded")) setOnboarding(true);
    const key=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setPalette(v=>!v)} if(e.key==="Escape") setPalette(false)};
    addEventListener("keydown",key); return()=>removeEventListener("keydown",key);
  },[]);
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("pulse-theme",theme)},[theme]);
  useEffect(()=>{localStorage.setItem("pulse-alerts",JSON.stringify(alerts))},[alerts]);
  useEffect(()=>{localStorage.setItem("pulse-goals",JSON.stringify(goals))},[goals]);
  useEffect(()=>{localStorage.setItem("pulse-records",JSON.stringify(records))},[records]);

  const initials=profile.name.trim().split(/\s+/).slice(0,2).map(part=>part[0]?.toUpperCase()).join("")||"U";
  const firstName=profile.name.trim().split(/\s+/)[0]||"Usuario";
  const business=useMemo(()=>{
    const revenue=records.Ventas.reduce((s,r)=>s+r.amount,0);
    const activeClients=records.Clientes.filter(r=>r.status!=="Inactivo").length;
    const riskClients=records.Clientes.filter(r=>r.status.toLowerCase().includes("riesgo")).length;
    const criticalStock=records.Inventario.filter(r=>r.amount<5||r.status.toLowerCase().includes("crítico")).length;
    const productivity=records.Equipo.length?records.Equipo.reduce((s,r)=>s+r.amount,0)/records.Equipo.length:0;
    const factors=[{name:"Tendencia de ventas",weight:25,score:Math.min(100,70+records.Ventas.length*5)},{name:"Margen de utilidad",weight:20,score:89},{name:"Estado del inventario",weight:15,score:Math.max(20,100-criticalStock*22)},{name:"Retención de clientes",weight:15,score:Math.max(25,100-riskClients*18)},{name:"Productividad del equipo",weight:10,score:productivity},{name:"Cumplimiento de tareas",weight:10,score:82},{name:"Alertas críticas",weight:5,score:Math.max(0,100-alerts.filter(a=>!a.done&&a.priority==="Crítica").length*30)}];
    const score=Math.round(factors.reduce((s,f)=>s+f.score*f.weight/100,0));
    return {revenue,activeClients,riskClients,criticalStock,productivity,score,factors};
  },[records,alerts]);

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
      <header><button className="menu" onClick={()=>setSidebar(true)}><Menu/></button><button className="search" onClick={()=>setPalette(true)}><Search size={17}/><span>Buscar o ejecutar una acción...</span><kbd>Ctrl K</kbd></button><div className="header-score"><span className="score-dot"/> <span>Salud del negocio</span><strong>{business.score}</strong><small>/100</small></div><button className="icon-btn" onClick={()=>setTheme(theme==="light"?"dark":"light")} aria-label="Cambiar tema">{theme==="light"?<Moon size={19}/>:<Sun size={19}/>}</button><button className="icon-btn bell" onClick={()=>go("Notificaciones")}><Bell size={19}/><i>{alerts.filter(a=>!a.done).length}</i></button><button className="avatar small profile-trigger" onClick={()=>setProfileOpen(true)} aria-label="Abrir perfil">{initials}</button></header>
      <div className="content">
        {section==="Resumen"&&<Dashboard go={go} exportCSV={exportCSV} firstName={firstName} business={business}/>} 
        {section==="Insights"&&<Insights business={business}/>}
        {section==="Simulador"&&<Simulator sim={sim} setSim={setSim} data={simData}/>} 
        {section==="Notificaciones"&&<Notifications alerts={alerts} setAlerts={setAlerts}/>} 
        {section==="Objetivos"&&<Goals goals={goals} setGoals={setGoals} flash={flash} owner={`${firstName} ${profile.name.trim().split(/\s+/)[1]?.[0]||""}.`.trim()}/>} 
        {["Ventas","Clientes","Inventario","Equipo"].includes(section)&&<Operations section={section} records={records} setRecords={setRecords} flash={flash}/>} 
      </div>
    </main>

    {palette&&<div className="modal-backdrop" onMouseDown={()=>setPalette(false)}><div className="palette" onMouseDown={e=>e.stopPropagation()}><div className="palette-search"><Search/><input autoFocus placeholder="¿Qué quieres hacer?" value={query} onChange={e=>setQuery(e.target.value)}/><kbd>ESC</kbd></div><div className="palette-list"><label>NAVEGACIÓN</label>{nav.flatMap(g=>g.items).filter(i=>i.name.toLowerCase().includes(query.toLowerCase())).map(i=><button key={i.name} onClick={()=>go(i.name)}><span><i.icon size={18}/> Ir a {i.name}</span><small>Abrir módulo ↵</small></button>)}<label>ACCIONES RÁPIDAS</label><button onClick={()=>{go("Objetivos");flash("Listo para crear un objetivo")}}><span><Plus size={18}/> Crear nuevo objetivo</span><small>Acción</small></button><button onClick={()=>setTheme(theme==="light"?"dark":"light")}><span><Moon size={18}/> Cambiar modo de color</span><small>Apariencia</small></button></div></div></div>}
    {onboarding&&<Onboarding step={tourStep} setStep={setTourStep} finish={finishTour}/>} 
    {profileOpen&&<ProfileModal profile={profile} initials={initials} close={()=>setProfileOpen(false)} save={(next:any)=>{setProfile(next);localStorage.setItem("pulse-profile",JSON.stringify(next));setProfileOpen(false);flash("Perfil actualizado correctamente")}}/>}
    {toast&&<div className="toast"><Check size={17}/>{toast}</div>}
  </div>
}

function Dashboard({go,exportCSV,firstName,business}:any){
  return <><div className="page-title"><div><p>DOMINGO, 26 DE JULIO</p><h1>Buenos días, {firstName} <span>👋</span></h1><p className="subtitle">Tu negocio se ve saludable. Hay 3 áreas que requieren tu atención.</p></div><div className="title-actions"><button className="secondary" onClick={exportCSV}><Download size={17}/> Exportar reporte</button><button className="primary" onClick={()=>go("Simulador")}><Zap size={17}/> Simular escenario</button></div></div>
    <section className="health-card"><div className="health-main"><div className="score-ring" style={{background:`conic-gradient(#3ea7ff 0 ${business.score}%,#ffffff18 ${business.score}%)`}}><div><strong>{business.score}</strong><small>/ 100</small></div></div><div><span className="eyebrow"><Sparkles size={14}/> BUSINESS HEALTH SCORE</span><h2>Tu negocio está {business.score>=85?"en excelente estado":business.score>=70?"saludable":"en atención"}</h2><p>Calculado automáticamente con <b>7 factores operativos</b>.</p><div className="score-tags"><span className="up"><ArrowUpRight/> Ventas activas</span><span className="up"><ArrowUpRight/> Productividad {Math.round(business.productivity)}%</span><span className="down"><ArrowDownRight/> {business.criticalStock} alertas de inventario</span></div></div></div><div className="health-action"><p>PRÓXIMA MEJOR ACCIÓN</p><strong>{business.riskClients?`Recupera ${business.riskClients} clientes en riesgo`:business.criticalStock?"Reabastece productos críticos":"Mantén el ritmo comercial"}</strong><span>Impacto directo en tu Health Score</span><button onClick={()=>go("Insights")}>Ver plan recomendado <ArrowUpRight size={16}/></button></div></section>
    <div className="metrics"><Metric icon={CircleDollarSign} label="Ingresos registrados" value={`$${business.revenue.toLocaleString("es-MX")}`} trend="Datos reales" note="Suma de ventas"/><Metric icon={WalletCards} label="Utilidad estimada" value={`$${Math.round(business.revenue*.284).toLocaleString("es-MX")}`} trend="28.4%" note="Margen actual"/><Metric icon={Users} label="Clientes activos" value={business.activeClients} trend={`${business.riskClients} en riesgo`} note="Base actual"/><Metric icon={Boxes} label="Inventario crítico" value={business.criticalStock} trend="En tiempo real" note="Productos bajo mínimo" negative/></div>
    <div className="dashboard-grid"><section className="card sales-chart"><CardHead title="Ingresos y utilidad" subtitle="Últimos 6 meses" action="Ver reporte"/><div className="legend"><span><i className="blue"/>Ingresos</span><span><i className="cyan"/>Utilidad</span></div><div className="chart-area"><div className="y-axis"><span>$1.5M</span><span>$1.0M</span><span>$500K</span><span>$0</span></div><div className="bars">{sales.map((v,i)=><div className="bar-group" key={v}><div className="bar income" style={{height:`${v/1.5}%`}}/><div className="bar profit" style={{height:`${v/4.2}%`}}/><span>{months[i]}</span></div>)}</div></div></section><section className="card attention"><CardHead title="Requiere tu atención" subtitle="3 elementos prioritarios" action="Ver todos"/><Alert icon={Users} tone="orange" title="3 clientes en riesgo" text="Sin compras en más de 70 días"/><Alert icon={Package} tone="red" title="2 productos críticos" text="Inventario menor a 5 unidades"/><Alert icon={Goal} tone="yellow" title="5 tareas atrasadas" text="Dos bloquean objetivos clave"/></section></div>
    <div className="dashboard-grid lower"><section className="card"><CardHead title="Insights para tu negocio" subtitle="Generados hoy por PulseOS" action="Ver insights" onAction={()=>go("Insights")}/>{insights.slice(0,2).map((x,i)=><div className={`mini-insight ${x.tone}`} key={i}><x.icon/><div><strong>{x.title}</strong><p>{x.text}</p></div><ChevronRight/></div>)}</section><section className="card"><CardHead title="Actividad reciente" subtitle="Actualizaciones de tu equipo" action="Ver actividad"/><div className="timeline"><Event color="blue" text={<><b>Ana Pérez</b> registró una venta por <b>$42,500</b></>} time="Hace 12 minutos"/><Event color="green" text={<><b>Luis Ramírez</b> completó “Actualizar catálogo”</>} time="Hace 48 minutos"/><Event color="purple" text={<>Inventario de <b>Monitor Ultra 27”</b> actualizado</>} time="Hace 2 horas"/><Event color="orange" text={<>Nuevo cliente: <b>Estudio Norte</b></>} time="Hace 4 horas"/></div></section></div>
  </>
}

function Metric({icon:Icon,label,value,trend,note,negative=false}:any){return <div className="metric card"><div className="metric-top"><span className="metric-icon"><Icon/></span><span className={negative?"trend neutral":"trend"}>{trend} <ArrowUpRight size={13}/></span></div><p>{label}</p><h3>{value}</h3><small>{note}</small></div>}
function CardHead({title,subtitle,action,onAction}:any){return <div className="card-head"><div><h3>{title}</h3><p>{subtitle}</p></div><button onClick={onAction}>{action}<ChevronRight size={15}/></button></div>}
function Alert({icon:Icon,tone,title,text}:any){return <div className="alert-row"><span className={`alert-icon ${tone}`}><Icon/></span><div><strong>{title}</strong><p>{text}</p></div><ChevronRight/></div>}
function Event({color,text,time}:any){return <div className="event"><i className={color}/><div><p>{text}</p><small>{time}</small></div></div>}

function Insights({business}:any){return <><SectionTitle eyebrow="INTELIGENCIA EMPRESARIAL" title="Business Insights" subtitle="PulseOS analiza tus datos y transforma patrones en decisiones concretas."/><div className="insight-hero card"><div><span><Sparkles/> ANÁLISIS DE HOY</span><h2>Tu negocio tiene un Health Score de {business.score}</h2><p>{business.riskClients?`Hay ${business.riskClients} cliente(s) en riesgo que requieren seguimiento.`:"La cartera de clientes se mantiene estable."} {business.criticalStock?`También existen ${business.criticalStock} productos con inventario crítico.`:"El inventario no presenta alertas críticas."}</p></div><div className="hero-number"><strong>{business.score}/100</strong><small>salud actual</small></div></div><div className="insight-grid">{insights.map((x,i)=><article className={`insight-card ${x.tone}`} key={i}><span><x.icon/></span><small>{x.tone==="positive"?"OPORTUNIDAD":x.tone==="warning"?"RIESGO":"EFICIENCIA"}</small><h3>{x.title}</h3><p>{x.text}</p><button>{x.action}<ArrowUpRight/></button></article>)}</div><section className="card factor-card"><CardHead title="¿Qué mueve tu Health Score?" subtitle="Contribución calculada con tus registros actuales"/><div className="factors">{business.factors.map((f:any)=><div className="factor" key={f.name}><span>{f.name}</span><div><i style={{width:`${f.score}%`}}/></div><b>{Math.round(f.score*f.weight/100)}/{f.weight}</b></div>)}</div></section></>}

function Simulator({sim,setSim,data}:any){const fields=[{key:"ventas",label:"Aumentar ventas",suffix:"%",min:-20,max:40},{key:"precios",label:"Cambiar precios",suffix:"%",min:-15,max:20},{key:"gastos",label:"Cambiar gastos",suffix:"%",min:-30,max:30},{key:"empleados",label:"Contratar empleados",suffix:"",min:0,max:10},{key:"clientes",label:"Nuevos clientes",suffix:"",min:0,max:25}];return <><SectionTitle eyebrow="PLANEACIÓN INTELIGENTE" title="Business Simulator" subtitle="Explora decisiones antes de tomarlas. Tus datos reales nunca serán modificados."/><div className="sim-grid"><section className="card controls"><div className="card-head"><div><h3>Variables del escenario</h3><p>Ajusta los controles para proyectar resultados</p></div><button onClick={()=>setSim({ventas:0,precios:0,gastos:0,empleados:0,clientes:0})}>Restablecer</button></div>{fields.map(f=><div className="control" key={f.key}><div><label>{f.label}</label><strong>{sim[f.key]>0?"+":""}{sim[f.key]}{f.suffix}</strong></div><input type="range" min={f.min} max={f.max} value={sim[f.key]} onChange={e=>setSim({...sim,[f.key]:+e.target.value})}/><div className="range"><span>{f.min}{f.suffix}</span><span>{f.max>0?"+":""}{f.max}{f.suffix}</span></div></div>)}</section><section className="projection"><div className="projection-top"><span><Zap/> ESCENARIO PROYECTADO</span><h3>Así cambiaría tu negocio</h3></div><div className="project-score card"><div className="score-ring small-ring"><div><strong>{data.score}</strong><small>/100</small></div></div><div><p>Business Health Score</p><h2>{data.score>=85?"Excelente":"Saludable"}</h2><span className="up">+{data.score-87} puntos</span></div></div><div className="project-kpis"><div className="card"><p>Ingresos proyectados</p><h3>${Math.round(data.income).toLocaleString("es-MX")}</h3><span className="up"><ArrowUpRight/> {Math.round((data.income/1320000-1)*100)}%</span></div><div className="card"><p>Utilidad proyectada</p><h3>${Math.round(data.profit).toLocaleString("es-MX")}</h3><span className={data.profit>375200?"up":"down"}><ArrowUpRight/> {Math.round((data.profit/375200-1)*100)}%</span></div></div><div className="card recommendation"><Sparkles/><div><strong>Lectura de PulseOS</strong><p>Este escenario mejora el crecimiento, aunque la contratación presiona la utilidad durante el primer mes. El punto de equilibrio llegaría en 11 semanas.</p></div></div></section></div></>}

function Notifications({alerts,setAlerts}:any){const [filter,setFilter]=useState("Todas");const visible=alerts.filter((a:any)=>filter==="Todas"||filter==="Resueltas"?filter==="Todas"||a.done:a.priority===filter.slice(0,-1));return <><SectionTitle eyebrow="CENTRO DE ALERTAS" title="Notificaciones" subtitle="Prioriza lo importante y convierte cada señal en una acción."/><div className="notification-layout"><section className="card"><div className="filter-row">{["Todas","Críticas","Altas","Resueltas"].map(f=><button key={f} className={filter===f?"selected":""} onClick={()=>setFilter(f)}>{f}{f==="Todas"&&<b>{alerts.filter((a:any)=>!a.done).length}</b>}</button>)}</div>{visible.map((a:any)=><article className={`notification ${a.done?"done":""}`} key={a.id}><span className={`priority-dot ${a.priority.toLowerCase().replace("í","i")}`}/><div><div className="notif-meta"><b>{a.priority}</b><span>{a.area}</span><small>{a.date}</small></div><h3>{a.title}</h3><p>{a.description}</p><button onClick={()=>setAlerts(alerts.map((x:any)=>x.id===a.id?{...x,done:!x.done}:x))}>{a.done?<><Check/> Reabrir alerta</>:<>{a.action}<ArrowUpRight/></>}</button></div></article>)}</section><aside className="card alert-summary"><h3>Resumen</h3>{["Crítica","Alta","Media","Baja"].map(p=><div key={p}><span>{p}s</span><b>{alerts.filter((a:any)=>a.priority===p&&!a.done).length}</b></div>)}<p><Sparkles/> Resolver las alertas críticas mejora automáticamente tu Health Score.</p></aside></div></>}

function Goals({goals,setGoals,flash,owner}:any){const add=()=>{setGoals([...goals,{id:Date.now(),name:"Nuevo objetivo estratégico",description:"Haz clic en +10% para registrar avances",deadline:"30 oct 2026",progress:0,owner,priority:"Media"}]);flash("Objetivo creado")};const advance=(id:number)=>{setGoals(goals.map((g:any)=>g.id===id?{...g,progress:Math.min(100,g.progress+10)}:g));flash("Avance actualizado")};const remove=(id:number)=>{if(confirm("¿Eliminar este objetivo?"))setGoals(goals.filter((g:any)=>g.id!==id))};return <><div className="page-title"><SectionTitle eyebrow="OBJETIVOS EMPRESARIALES" title="Objetivos y OKRs" subtitle="Alinea al equipo y mide el avance de forma automática."/><button className="primary" onClick={add}><Plus/> Nuevo objetivo</button></div><div className="goal-overview"><div className="card"><small>OBJETIVOS ACTIVOS</small><strong>{goals.length}</strong><span>Actualizados en tiempo real</span></div><div className="card"><small>AVANCE PROMEDIO</small><strong>{goals.length?Math.round(goals.reduce((s:any,g:any)=>s+g.progress,0)/goals.length):0}%</strong><span className="up">Progreso general</span></div><div className="card"><small>COMPLETADOS</small><strong>{goals.filter((g:any)=>g.progress===100).length}</strong><span>Objetivos al 100%</span></div></div><section className="card goal-list">{goals.map((g:any)=><article key={g.id}><div className="goal-status"><Goal/><span>{g.progress===100?"COMPLETADO":"EN CURSO"}</span></div><div className="goal-body"><div><h3>{g.name}</h3><p>{g.description}</p></div><b className={`pill ${g.priority.toLowerCase()}`}>{g.priority}</b><div className="progress"><div><i style={{width:`${g.progress}%`}}/></div><strong>{g.progress}%</strong></div><div className="goal-foot"><span><span className="avatar tiny">{g.owner.split(" ").map((x:string)=>x[0]).join("")}</span>{g.owner}</span><span className="goal-actions"><button onClick={()=>advance(g.id)}>+10% avance</button><button className="delete" onClick={()=>remove(g.id)}>Eliminar</button></span></div></div></article>)}</section></>}

function Operations({section,records,setRecords,flash}:any){
  const config:any={Ventas:{icon:TrendingUp,label:"Ingresos registrados",statuses:["Completada","Pendiente","Cancelada"],hint:"Importe de la venta"},Clientes:{icon:Users,label:"Clientes registrados",statuses:["Saludable","En riesgo","Nuevo","Inactivo"],hint:"Ingresos del cliente"},Inventario:{icon:Boxes,label:"Unidades en inventario",statuses:["Estable","Bajo","Crítico"],hint:"Unidades disponibles"},Equipo:{icon:BriefcaseBusiness,label:"Productividad promedio",statuses:["Activo","Vacaciones","Inactivo"],hint:"Productividad (%)"}};
  const d=config[section], list:BusinessRecord[]=records[section];
  const [search,setSearch]=useState(""); const [editing,setEditing]=useState<BusinessRecord|null>(null); const [adding,setAdding]=useState(false);
  const total=list.reduce((s,r)=>s+r.amount,0); const display=section==="Ventas"?`$${total.toLocaleString("es-MX")}`:section==="Clientes"?list.length:section==="Inventario"?`${total} uds.`:`${Math.round(total/(list.length||1))}%`;
  const filtered=list.filter(r=>`${r.name} ${r.value} ${r.status}`.toLowerCase().includes(search.toLowerCase()));
  const save=(record:BusinessRecord)=>{const next=editing?list.map(r=>r.id===record.id?record:r):[record,...list];setRecords({...records,[section]:next});setEditing(null);setAdding(false);flash(editing?"Registro actualizado":"Registro creado")};
  const remove=(id:number)=>{if(confirm("¿Eliminar este registro? Esta acción no se puede deshacer.")){setRecords({...records,[section]:list.filter(r=>r.id!==id)});flash("Registro eliminado")}};
  const exportData=()=>{const rows=[["Nombre","Valor","Estado","Cantidad"],...list.map(r=>[r.name,r.value,r.status,String(r.amount)])];const blob=new Blob(["\ufeff"+rows.map(r=>r.map(v=>`\"${v}\"`).join(",")).join("\n")],{type:"text/csv"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`PulseOS-${section.toLowerCase()}.csv`;a.click();flash("Archivo descargado")};
  return <><SectionTitle eyebrow="OPERACIÓN" title={section} subtitle={`Crea, edita y elimina información de ${section.toLowerCase()}; el Health Score se recalcula automáticamente.`}/><div className="operations-hero card"><span><d.icon/></span><div><small>{d.label.toUpperCase()}</small><h2>{display}</h2><p><b>{list.length} registros</b> guardados en este navegador</p></div><button className="primary" onClick={()=>setAdding(true)}><Plus/> Nuevo registro</button></div><section className="card table-card"><div className="record-toolbar"><div className="table-search"><Search/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={`Buscar en ${section.toLowerCase()}...`}/></div><button className="secondary" onClick={exportData}><Download/> Exportar CSV</button></div>{filtered.length?filtered.map(r=><div className="data-row editable-row" key={r.id}><span className="record-icon">{r.name[0]}</span><strong>{r.name}</strong><span>{r.value}</span><b className={`status ${r.status.toLowerCase().replaceAll(" ","-")}`}>{r.status}</b><div className="row-actions"><button onClick={()=>setEditing(r)}>Editar</button><button className="delete" onClick={()=>remove(r.id)}>Eliminar</button></div></div>):<div className="empty-state"><Search/><strong>No encontramos registros</strong><span>Prueba otra búsqueda o crea uno nuevo.</span></div>}</section>{(adding||editing)&&<RecordModal section={section} config={d} record={editing} close={()=>{setAdding(false);setEditing(null)}} save={save}/>}</>
}

function RecordModal({section,config,record,close,save}:any){
  const [name,setName]=useState(record?.name||"");const [amount,setAmount]=useState(record?.amount??0);const [status,setStatus]=useState(record?.status||config.statuses[0]);
  const submit=(e:React.FormEvent)=>{e.preventDefault();const value=section==="Ventas"||section==="Clientes"?`$${Number(amount).toLocaleString("es-MX")}`:section==="Inventario"?`${amount} unidades`:config.hint.includes("Productividad")?`${amount}% productividad`:String(amount);save({id:record?.id||Date.now(),name:name.trim(),amount:Number(amount),status,value})};
  return <div className="modal-backdrop record-backdrop" onMouseDown={close}><form className="profile-modal record-modal" onSubmit={submit} onMouseDown={e=>e.stopPropagation()}><div className="profile-modal-head"><div><small>{section.toUpperCase()}</small><h2>{record?"Editar registro":"Nuevo registro"}</h2><p>Esta información actualizará automáticamente tus indicadores.</p></div><button type="button" onClick={close}><X/></button></div><div className="profile-fields"><label>Nombre<input autoFocus required value={name} onChange={e=>setName(e.target.value)} placeholder={section==="Equipo"?"Nombre del colaborador":"Nombre o referencia"}/></label><label>{config.hint}<input required type="number" min="0" step="any" value={amount} onChange={e=>setAmount(+e.target.value)}/></label><label>Estado<select value={status} onChange={e=>setStatus(e.target.value)}>{config.statuses.map((s:string)=><option key={s}>{s}</option>)}</select></label></div><div className="profile-actions"><button type="button" className="secondary" onClick={close}>Cancelar</button><button type="submit" className="primary"><Check/> {record?"Guardar cambios":"Crear registro"}</button></div></form></div>
}

function SectionTitle({eyebrow,title,subtitle}:any){return <div className="section-title"><p>{eyebrow}</p><h1>{title}</h1><span>{subtitle}</span></div>}

function ProfileModal({profile,initials,close,save}:any){
  const [draft,setDraft]=useState(profile);
  const submit=(e:React.FormEvent)=>{e.preventDefault();if(!draft.name.trim()||!draft.role.trim()||!draft.company.trim())return;save({name:draft.name.trim(),role:draft.role.trim(),company:draft.company.trim()})};
  return <div className="modal-backdrop profile-backdrop" onMouseDown={close}><form className="profile-modal" onSubmit={submit} onMouseDown={e=>e.stopPropagation()}><div className="profile-modal-head"><div><small>CUENTA PERSONAL</small><h2>Editar perfil</h2><p>Personaliza cómo apareces dentro de PulseOS.</p></div><button type="button" onClick={close} aria-label="Cerrar"><X/></button></div><div className="profile-identity"><span className="avatar profile-avatar">{initials}</span><div><strong>{draft.name||"Tu nombre"}</strong><small>{draft.role||"Tu cargo"} · {draft.company||"Tu empresa"}</small></div></div><div className="profile-fields"><label>Nombre completo<input autoFocus value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})} placeholder="Ej. Elias Bissu" maxLength={60}/></label><label>Cargo<input value={draft.role} onChange={e=>setDraft({...draft,role:e.target.value})} placeholder="Ej. Administrador" maxLength={50}/></label><label>Empresa<input value={draft.company} onChange={e=>setDraft({...draft,company:e.target.value})} placeholder="Ej. Nova Labs" maxLength={60}/></label></div><p className="profile-note">Los cambios se guardan en este navegador y se reflejan inmediatamente en la aplicación.</p><div className="profile-actions"><button type="button" className="secondary" onClick={close}>Cancelar</button><button type="submit" className="primary"><Check/> Guardar cambios</button></div></form></div>
}

function Onboarding({step,setStep,finish}:any){const steps=[{icon:Activity,title:"Bienvenida a PulseOS",text:"Tu nuevo centro de inteligencia empresarial. En menos de un minuto conocerás cómo convertir datos en mejores decisiones."},{icon:Gauge,title:"La salud de tu negocio, clara",text:"El Business Health Score combina ventas, margen, inventario, clientes y equipo. Siempre sabrás qué lo mueve y cómo mejorarlo."},{icon:Sparkles,title:"Insights que te dicen qué hacer",text:"PulseOS detecta riesgos y oportunidades, los explica en lenguaje claro y recomienda la siguiente mejor acción."},{icon:Command,title:"Todo a un atajo de distancia",text:"Presiona Ctrl + K en cualquier momento para navegar, buscar información o ejecutar acciones rápidas."}];const s=steps[step];return <div className="modal-backdrop onboarding"><div className="tour"><button className="tour-close" onClick={finish}><X/></button><div className="tour-visual"><span className="tour-logo"><Activity/></span><div className="pulse-lines"><i/><i/><i/></div><s.icon className="tour-icon"/></div><div className="tour-content"><small>PASO {step+1} DE {steps.length}</small><h2>{s.title}</h2><p>{s.text}</p><div className="tour-footer"><div>{steps.map((_:any,i:number)=><i className={i===step?"active":""} key={i}/>)}</div>{step===steps.length-1?<button className="primary" onClick={finish}>Entrar a PulseOS <ArrowUpRight/></button>:<button className="primary" onClick={()=>setStep(step+1)}>Continuar <ChevronRight/></button>}</div></div></div></div>}
