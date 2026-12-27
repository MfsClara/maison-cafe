"use strict";
// Formulário de contato
const contactForm=M.$("#contactForm");
const messageField=M.$("#contactMessage");
function updateMessageCount(){if(messageField)M.$("#messageCount").textContent=messageField.value.length+" / 1000";}
messageField?.addEventListener("input",updateMessageCount);
contactForm?.addEventListener("submit",e=>{
    e.preventDefault();
    if(!contactForm.reportValidity())return;
    contactForm.reset();updateMessageCount();
    M.message(M.tr("Mensagem simulada!","Message simulated!"),M.tr("Nenhuma mensagem foi enviada. Obrigado por experimentar a Maison Café.","No message was sent. Thank you for exploring Maison Café."));
});
