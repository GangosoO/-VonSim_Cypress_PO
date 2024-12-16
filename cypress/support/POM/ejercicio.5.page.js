class Ejercicio5 {
    get = {
        //Account Information
        liEditor: () => cy.get('[class="cm-editor ͼ1 ͼ2 ͼ4"]'), //Limpiar Codigo
        liEditor1: () => cy.get('[class="cm-editor ͼ1 ͼ2 ͼ4"]'), //Limpiar Codigo
        teCost: () => cy.get('.cm-content'), //Ingresar Codigo
        alBUTTON: () => cy.get('[title="Alejar"]'), //Alejar Zoom
        coAjuste: () => cy.get('[title="Configuración"]').eq('0'), // Boton ajuste
        teBUTTON: () => cy.get('[role="switch"]').eq('0'), // open al Teclado 
        memoriaBUTTON: () => cy.get('input[type="text"]').eq('0'), //Fijar Memoria
        iniciarBUTTON: () => cy.get('[type="button"]').eq('0'), //Iniciar
        completoBUTTON: () => cy.get('[role="menuitem"]').eq('2'),// inicio completo
    
        //Teclado Alfabetico
        aBUTTOM: () => cy.get('[data-skbtn="A"]'),
        zBUTTOM: () => cy.get('[data-skbtn="Z"]'),
        a2BUTTOM: () => cy.get("[class='hg-button hg-standardBtn']").eq('24'),
        z2BUTTOM: () => cy.get("[class='hg-button hg-standardBtn']").eq('37'),
        kBUTTON: () => cy.get("[class='hg-button hg-standardBtn']").eq('31'),
        eBUTTON: () => cy.get("[class='hg-button hg-standardBtn']").eq('15'),
        nBUTTON: () => cy.get("[class='hg-button hg-standardBtn']").eq('42'),
        dBUTTON: () => cy.get("[class='hg-button hg-standardBtn']").eq('26'),
        lBUTTON: () => cy.get("[class='hg-button hg-standardBtn']").eq('32'),
        enterBUTTON: () => cy.get('[data-skbtnuid="es-r2b13"]').eq('0'), //Enter en el Teclado
        pantallaBUTTON: () => cy.get("[class='_text_6nvz7_22']"),// pantalla
        pantallaBUTTON1: () => cy.get("[class='_text_6nvz7_22']"),// pantalla
        pantallaBUTTON2: () => cy.get("[class='_text_6nvz7_22']"),// pantalla
        pantallaBUTTON3: () => cy.get("[class='_text_6nvz7_22']"),// pantalla
        pantallaBUTTON4: () => cy.get("[class='_text_6nvz7_22']"),// pantalla
        pantallaBUTTON5: () => cy.get("[class='_text_6nvz7_22']"),// pantalla
    
        //Teclado Numerico
        n1BUTTOM: () => cy.get('[data-skbtn="1"]'),
        n2BUTTOM: () => cy.get('[data-skbtn="2"]'),
        n3BUTTOM: () => cy.get('[data-skbtn="3"]'),
        n4BUTTOM: () => cy.get('[data-skbtn="4"]'),
        n5BUTTOM: () => cy.get('[data-skbtn="5"]'),
    
        // Teclado Caracteres Especiales
        shitBUTTOM: () => cy.get('[data-skbtn="{shiftleft}"]'),
        e1BUTTOM: () => cy.get('[data-skbtn="%"]'), 
        e2BUTTOM: () => cy.get('[data-skbtn="$"]'),
        e3BUTTOM: () => cy.get('[data-skbtn="!"]'),
        e4BUTTOM: () => cy.get('[data-skbtn="&"]'),
      }
    
      //Funciones
      LimpiarED(type) {
        this.get.liEditor().type(type)
      }
      LimpiarED1(type) {
        this.get.liEditor().type(type)
      }
      TExtoco(type) {
        this.get.teCost().type(type);
      }
      ENTERal() {
        this.get.alBUTTON().click();
      }
      ENTERco() {
        this.get.coAjuste().click();
      }
      ENTERte() {
        this.get.teBUTTON().click();
      }
      ENTERmemoria(type) {
        this.get.memoriaBUTTON().type(type);
      }
      ENTERiniciar() {
        this.get.iniciarBUTTON().click();
      }
      ENTERcompleto() {
        this.get.completoBUTTON().click();
      }
    
      //Teclado Alfabetico
      TECLADOk() {
        this.get.kBUTTON().click({force: true} );
      }
      TECLADOe() {
        this.get.eBUTTON().click({force: true} );
      }
      TECLADOn() {
        this.get.nBUTTON().click({force: true} );
      }
      TECLADOd() {
        this.get.dBUTTON().click({force: true} );
      }
      TECLADOl() {
        this.get.lBUTTON().click({force: true} );
      }
      TECLADOA(){
        this.get.aBUTTOM().click({force: true} );
      }
      TECLADOZ(){
        this.get.zBUTTOM().click({force: true} );
      }
      TECLADOa(){
        this.get.a2BUTTOM().click({force: true} );
      }
      TECLADOz(){
        this.get.z2BUTTOM().click({force: true} );
      }
      TECLADOenter() {
        this.get.enterBUTTON().click({force: true} );
      }
      VERpantalla() {
        this.get.pantallaBUTTON().contains('kendell').scrollTo('right', { ensureScrollable: false });
      }
      VERpantalla5() {
        this.get.pantallaBUTTON5().contains('AZAZ').scrollTo('right', { ensureScrollable: false });
      }
      //Teclado Numerico $ Alfanumerico
      TECLADO1() {
        this.get.n1BUTTOM().click({force: true} );
      }
      TECLADO2() {
        this.get.n2BUTTOM().click({force: true} );
      }
      TECLADO3() {
        this.get.n3BUTTOM().click({force: true} );
      }
      TECLADO4() {
        this.get.n4BUTTOM().click({force: true} );
      }
      TECLADO5() {
        this.get.n5BUTTOM().click({force: true} );
      }
      VERpantalla1() {
        this.get.pantallaBUTTON1().contains('12345');
      }
      VERpantalla2() {
        this.get.pantallaBUTTON1().contains('1ke4nd');
      }
    
      //Contains para Caracteres Especiales
      BUTTONshit() {
        this.get.shitBUTTOM().click();
      }
      BUTTONe1() {
        this.get.e1BUTTOM().click();
      }
      BUTTONe2() {
        this.get.e2BUTTOM().click();
      }
      BUTTONe3() {
        this.get.e3BUTTOM().click();
      }
      BUTTONe4() {
        this.get.e4BUTTOM().click();
      }
      VERpantalla3() {
        this.get.pantallaBUTTON3().contains('%$!&');
      }
      VERpantalla4() {
        this.get.pantallaBUTTON4().contains('vonsim');
      }
}  
export const ejercicio5 = new Ejercicio5();