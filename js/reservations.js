"use strict";
// Reservas
const bookingForm=M.$("#bookingForm");
if(bookingForm){
    let step=1;
    const date=M.$("#bookingDate"),time=M.$("#bookingTime"),guests=M.$("#guests"),experience=M.$("#experience"),table=M.$("#table"),occasion=M.$("#occasion");
    const localDate=d=>{const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(d);const get=k=>parts.find(p=>p.type===k).value;return get("year")+"-"+get("month")+"-"+get("day");};
    date.min=localDate(new Date());
    const max=new Date();max.setDate(max.getDate()+60);date.max=localDate(max);
    const displayDate=()=>date.value?new Intl.DateTimeFormat(M.lang==="en"?"en-US":"pt-BR",{dateStyle:"long"}).format(new Date(date.value+"T12:00:00")):"—";
    const optionText=el=>el.selectedOptions[0]?.textContent||"—";
    // Horários
    function available(){
        if(!date.value||date.value<date.min||date.value>date.max)return [];
        const day=new Date(date.value+"T12:00:00").getDay();
        const close=day===6?22:day===0?18:20;
        let start=8*60,end=close*60-90;
        if(experience.value==="brunch")end=Math.min(end,14*60-90);
        if(experience.value==="afternoon"){start=14*60;end=Math.min(end,18*60-90);}
        const current=new Intl.DateTimeFormat("en-GB",{timeZone:"America/Sao_Paulo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date());
        const list=[];
        for(let i=start;i<=end;i+=30){
            const value=String(Math.floor(i/60)).padStart(2,"0")+":"+String(i%60).padStart(2,"0");
            if(date.value!==date.min||value>current)list.push(value);
        }
        return list;
    }
    function times(){
        const previous=time.value;
        const list=available();
        time.replaceChildren(new Option(M.tr("Selecione um horário","Choose a time"),""));
        list.forEach(v=>time.add(new Option(v,v)));
        if(list.includes(previous))time.value=previous;
        summary();
    }
    function summary(){
        const pairs=[[M.tr("Data","Date"),displayDate()],[M.tr("Horário","Time"),time.value||"—"],[M.tr("Pessoas","Guests"),guests.value],[M.tr("Experiência","Experience"),optionText(experience)],[M.tr("Mesa","Table"),optionText(table)],[M.tr("Ocasião","Occasion"),optionText(occasion)]];
        M.$("#bookingSummary").innerHTML=pairs.map(([k,v])=>"<div><dt>"+M.escape(k)+"</dt><dd>"+M.escape(v)+"</dd></div>").join("");
    }
    // Etapas
    function show(next){
        step=next;
        M.$$("[data-step]",bookingForm).forEach(field=>{
            const active=Number(field.dataset.step)===step;field.hidden=!active;field.disabled=!active;
        });
        M.$$(".steps li").forEach((li,i)=>{
            li.classList.toggle("active",i+1===step);
            if(i+1===step)li.setAttribute("aria-current","step");else li.removeAttribute("aria-current");
        });
        summary();
    }
    function valid(){
        const field=M.$("[data-step='"+step+"']",bookingForm);
        for(const input of M.$$("input,select,textarea",field))if(!input.reportValidity())return false;
        if(step===1&&!available().includes(time.value)){M.toast(M.tr("Escolha um horário disponível.","Choose an available time."));return false;}
        return true;
    }
    M.$$("[data-next]",bookingForm).forEach(b=>b.addEventListener("click",()=>{if(valid())show(Math.min(3,step+1));}));
    M.$$("[data-prev]",bookingForm).forEach(b=>b.addEventListener("click",()=>show(Math.max(1,step-1))));
    date.addEventListener("change",times);experience.addEventListener("change",times);
    bookingForm.addEventListener("input",summary);
    document.addEventListener("maison:language",times);
    // Comprovante demonstrativo
    bookingForm.addEventListener("submit",e=>{
        e.preventDefault();
        if(!valid())return;
        if(step!==3){show(step+1);return;}
        if(!available().includes(time.value)){show(1);times();return;}
        const code="MC-"+Math.random().toString(36).slice(2,8).toUpperCase();
        const extra='<div class="ticket"><strong>'+M.tr("Comprovante demonstrativo","Demo receipt")+' · '+code+'</strong><dl>'+M.$("#bookingSummary").innerHTML+'</dl></div><button class="button outline" id="printTicket">'+M.tr("Imprimir comprovante","Print receipt")+'</button>';
        M.message(M.tr("Reserva simulada!","Reservation simulated!"),M.tr("Nenhuma mesa real foi reservada. Este comprovante não tem validade comercial.","No real table was reserved. This receipt has no commercial validity."),extra);
        M.$("#printTicket").addEventListener("click",()=>window.print());
        bookingForm.reset();show(1);times();
    });
    show(1);times();
}
