/* Dados do site: fotos, categorias e fotos que já vêm no catálogo */
window.Site={
  IMG:["imagens/cozinha-integrada.jpg", "imagens/bancada-pedra.jpg", "imagens/painel-ripado.jpg", "imagens/lavabo.jpg", "imagens/estar-refeicao.jpg", "imagens/copa-azul.jpg", "imagens/dormitorio-luminaria.jpg", "imagens/escritorio.jpg", "imagens/banheiro-nicho-led.jpg", "imagens/painel-tv-ripado.jpg", "imagens/estudo-azul.jpg", "imagens/nicho-marmore.jpg", "imagens/bancada-estante.jpg", "imagens/quarto-compacto.jpg"], /* 0 cozinha · 1 bancada · 2 painel ripado · 3 lavabo · 4 estar · 5 copa · 6 dormitório · 7 escritório */
  CATS:[["cozinhas","Cozinhas"],["salas","Salas"],["banheiros","Banheiros"],["dormitorios","Dormitórios"]],
  HERO:[2,1,0,4,3,5],
  hidden:new Set(),
  $:(s,r=document)=>r.querySelector(s),
  $$:(s,r=document)=>[...r.querySelectorAll(s)]
};
Site.SEED=[
 ["Cozinha & integração","cozinhas",0,"A integração entre a cozinha e a sala de jantar cria conexão e unidade no ambiente, reforçadas pela marcenaria personalizada."],
 ["Estar & acolher","salas",4,"Sala de jantar aconchegante com marcenaria planejada que maximiza o espaço de armazenamento por meio de um cantinho italiano."],
 ["Texturas & luz","salas",2,"Aparador personalizado com portas ripadas, emoldurado por um painel em estilo pórtico com acabamento amadeirado."],
 ["Conexões naturais","cozinhas",1,"Marcenaria amadeirada integrada ao ambiente de estar."],
 ["Pausa & bem-estar","banheiros",3,"Banheiro com painel ripado em marcenaria sob medida."],
 ["Rotina bem planejada","cozinhas",5,"Copa com armário suspenso azul e ripado de madeira, com armazenamento, eletrodomésticos e área de refeições."],
 ["Descanso & luz","dormitorios",6,"Cabeceira estofada com iluminação indireta e luminária de parede."],
 ["Foco & ordem","dormitorios",7,"Quarto com bancada em L, prateleiras suspensas com luz e gaveteiros sob medida."],
 ["Nicho & luz","banheiros",8,"Banheiro social com armário inferior amadeirado, armário superior com portas espelhadas e nicho decorativo com iluminação embutida."],
 ["Painel & vitrine","salas",9,"Painel de TV em madeira clara, rack suspenso ripado e nichos iluminados."],
 ["Canto de refeições em azul","cozinhas",10,"Armário em madeira e nichos em azul com bancada para refeições."],
 ["Penteadeira suspensa com LED","dormitorios",11,"Penteadeira em MDF com acabamento de pedra, prateleiras de vidro e iluminação em LED."],
 ["Cabeceira com bancada","dormitorios",12,"Móvel de cabeceira com bancada de trabalho em madeira, cantos arredondados e tomadas embutidas, integrado ao guarda-roupa."],
 ["Quarto bem resolvido","dormitorios",13,"Cabeceira baixa, criados e bancada de trabalho em marcenaria sob medida."]]
  .map(x=>({t:x[0],c:x[1],k:x[2],d:x[3],s:Site.IMG[x[2]],f:false}));
